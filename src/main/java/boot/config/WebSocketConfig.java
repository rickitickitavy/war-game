package boot.config;

import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import web.socket.message.ChatMessage;

import java.security.Principal;

@Configuration
@EnableWebSocketMessageBroker
@Profile("!test")
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

  @Autowired
  BeanFactory beanFactory;

  private SimpMessagingTemplate simpMessagingTemplate = null;

  private SimpMessagingTemplate getSimpMessagingTemplate() {
    if (simpMessagingTemplate == null) {
      synchronized (this) {
        if (simpMessagingTemplate == null) {
          simpMessagingTemplate = beanFactory.getBean(SimpMessagingTemplate.class);
        }
      }
    }

    return simpMessagingTemplate;
  }


  @Override
  public void configureMessageBroker(MessageBrokerRegistry config) {
    config.enableSimpleBroker("/topic");
    config.setApplicationDestinationPrefixes("/wargame");
  }

  @EventListener
  public void onSocketDisconnected(SessionDisconnectEvent event) {
    StompHeaderAccessor sha = StompHeaderAccessor.wrap(event.getMessage());
    UsernamePasswordAuthenticationToken token = (UsernamePasswordAuthenticationToken) sha.getHeader("simpUser");
    if (token != null) {
      // Есть имя оотключившегося пользователя
      getSimpMessagingTemplate().convertAndSend("/topic/tavernChat"
              , new ChatMessage(token.getName(), "<span style=\"color: orange\">"
                      + token.getName() + " покидает таверну</span> !")
                      .setDisconnected(true));
    }
  }


  @Override
  public void registerStompEndpoints(StompEndpointRegistry registry) {
    registry.addEndpoint("/wsInit").withSockJS();
  }

}