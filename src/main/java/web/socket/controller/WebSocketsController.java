package web.socket.controller;

import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import web.socket.message.ChatMessage;

import java.security.Principal;

@Controller
public class WebSocketsController {

  @MessageMapping("/tavern-hello")
  @SendTo("/topic/tavernChat")
  public ChatMessage greeting(@Payload ChatMessage message
          , Principal user) throws Exception {
    Thread.sleep(300); // simulated delay
    return new ChatMessage(user.getName(), "В таверну заходит " + user.getName() + "!");
  }

  @MessageMapping("/tavern-sayToAll")
  @SendTo("/topic/tavernChat")
  public ChatMessage sayToAll(@Payload ChatMessage message
          , Principal user) throws Exception {
    return new ChatMessage(user.getName(), message.getMessage());
  }


}