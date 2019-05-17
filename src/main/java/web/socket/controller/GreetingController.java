package web.socket.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import web.socket.message.ChatMessage;

@Controller
public class GreetingController {

  private String getCurrentUserName(){
    return SecurityContextHolder.getContext().getAuthentication().getName();
  }

  @MessageMapping("/hello")
  @SendTo("/topic/tavernChat")
  public ChatMessage greeting(ChatMessage message) throws Exception {
    Thread.sleep(1000); // simulated delay
    return new ChatMessage(getCurrentUserName(), "В таверну заходит " + getCurrentUserName() + "!");
  }

  @MessageMapping("/sayToAll")
  @SendTo("/topic/tavernChat")
  public ChatMessage sayToAll(ChatMessage message) throws Exception {
    Thread.sleep(1000); // simulated delay
    return new ChatMessage(getCurrentUserName(), message.getMessage());
  }


}