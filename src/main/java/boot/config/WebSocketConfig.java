package boot.config;

import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.AutowireCapableBeanFactory;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.context.support.SpringBeanAutowiringSupport;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import web.socket.message.ChatMessage;

import javax.annotation.PostConstruct;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {


  @Autowired
  BeanFactory beanFactory;

//  private SimpMessagingTemplate simpMessagingTemplate;

  @PostConstruct
  public void init(){
//    simpMessagingTemplate = beanFactory.getBean(SimpMessagingTemplate.class);
  }

  @Override
  public void configureMessageBroker(MessageBrokerRegistry config) {
    config.enableSimpleBroker("/topic");
    config.setApplicationDestinationPrefixes("/wargame");
  }


  public void initTimeSend(){
    new Thread(() -> {
      SimpMessagingTemplate simpMessagingTemplate = beanFactory.getBean(SimpMessagingTemplate.class);
      while (!Thread.interrupted()){
        try{
          Thread.sleep(500);
        } catch (Throwable th){}

        simpMessagingTemplate.convertAndSend("/topic/tavernChat", new ChatMessage("system", "chat"));
      }
    }).start();
  }

  @Override
  public void registerStompEndpoints(StompEndpointRegistry registry) {
    registry.addEndpoint("/wsInit").withSockJS();
//    initTimeSend();
  }

}