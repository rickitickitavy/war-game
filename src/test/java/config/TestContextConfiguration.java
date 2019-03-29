package config;

import api.core.database.service.PlayerWarriorService;
import api.core.database.service.UserService;
import org.mockito.Mockito;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.*;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@ComponentScan(basePackages = {"core", "api", "web", "tests"})
@EnableTransactionManagement
@ActiveProfiles("test")
public class TestContextConfiguration {
  @Bean
  @Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
  @Profile("mockDb")
  PlayerWarriorService getPlayerWarriorService(){
    return Mockito.mock(PlayerWarriorService.class);
  }

  @Bean
  @Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
  @Profile("mockDb")
  UserService getUserService(){
    return Mockito.mock(UserService.class);
  }

}
