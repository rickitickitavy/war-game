package boot.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import web.socket.message.ChatMessage;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

  @Autowired
  private SimpMessagingTemplate simpMessagingTemplate;

  @Override
  public void configureMessageBroker(MessageBrokerRegistry config) {
    config.enableSimpleBroker("/topic");
    config.setApplicationDestinationPrefixes("/wargame");
  }


  public void initTimeSend(){
    new Thread(() -> {
      while (!Thread.interrupted()){
        try{
          Thread.sleep(5000);
        } catch (Throwable th){}

        simpMessagingTemplate.convertAndSend("/topic/tavernChat", new ChatMessage("system", "chat"));
      }
    }).start();
  }

  @Override
  public void registerStompEndpoints(StompEndpointRegistry registry) {
    registry.addEndpoint("/wsInit").withSockJS();
    initTimeSend();
  }

}