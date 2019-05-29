package web.socket.controller;

import api.core.Core;
import core.game.CoreImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Profile;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.util.StringUtils;
import web.socket.message.ChatMessage;

import java.security.Principal;
import java.util.Arrays;

@Controller
@Profile("!test")
public class WebSocketsController {

  public static final String GLOBAL_CONTEXT_MESSAGES_CHANNEL = "/topic/context/global";
  public static final String PRIVATE_CONTEXT_MESSAGES_CHANNEL = "/topic/context/context-";

  @Autowired
  private SimpMessagingTemplate simpMessagingTemplate;

  @Autowired
  Core core;

  public void initTimeSend() {
    new Thread(() -> {
      while (!Thread.interrupted()) {
        try {
          Thread.sleep(500);
        } catch (Throwable th) {
        }

        simpMessagingTemplate.convertAndSend("/topic/tavernChat", new ChatMessage("system", "chat"));
      }
    }).start();
  }


  @MessageMapping("/tavern-hello")
  @SendTo("/topic/tavernChat")
  public ChatMessage greeting(@Payload ChatMessage message
          , Principal user) throws Exception {
    Thread.sleep(300); // simulated delay
    ((CoreImpl)core).addActiveUser(user.getName(), "/topic/tavernChat");
    return new ChatMessage(user.getName(), "<span style=\"color: green\">В таверну заходит " + user.getName() + "</span> !")
            .setConnected(true);
  }

  @MessageMapping("/tavern-sayToAll")
  @SendTo("/topic/tavernChat")
  public ChatMessage sayToAll(@Payload ChatMessage message
          , Principal user) throws Exception {
    // поищем список пользователей
    String messageText = message.getMessage().trim();
    if (messageText.startsWith("[") && messageText.contains("]:")) {
      // это сообщение адресовано определенным пользователям
      messageText = messageText.substring(1).trim();
      String usersList = messageText.substring(0, messageText.indexOf("]:"));
      final String textToSend = messageText.substring(messageText.indexOf("]:") + 2).trim().replace("<", "[").replace(">", "]");

      if (!StringUtils.isEmpty(textToSend)){
        // отправить самому себе
        simpMessagingTemplate.convertAndSend("/topic/tavernChat-wisper-" + user.getName().toLowerCase()
                , new ChatMessage(user.getName(), textToSend).setWisp(true));
        // оправить остальным по списку
        String[] users = usersList.split(",");
        Arrays.stream(users)
                .filter(s -> !s.trim().toLowerCase().equals(user.getName().toLowerCase()))
                .forEach(userName -> {
                  simpMessagingTemplate.convertAndSend("/topic/tavernChat-wisper-" + userName.trim().toLowerCase()
                          , new ChatMessage(user.getName(), textToSend).setWisp(true));
                });
      }

      return null;
    } else {
      return new ChatMessage(user.getName(), message.getMessage().replace("<", "[").replace(">", "]"));
    }
  }

}