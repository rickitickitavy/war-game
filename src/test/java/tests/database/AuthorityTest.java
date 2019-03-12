package tests.database;

import abstracts.AbstractMapTest;
import api.game.wraper.GameWrapper;
import boot.config.DatabaseConfiguration;
import boot.config.security.SecurityConfig;
import config.TestContextConfiguration;
import org.hibernate.SessionFactory;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.context.support.AnnotationConfigContextLoader;
import org.springframework.util.Assert;

/**
 * Проверка Пользователей и авторизации
 */
@RunWith(SpringRunner.class)
@SpringBootTest(classes = {AuthorityTest.class})
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = {TestContextConfiguration.class, DatabaseConfiguration.class, SecurityConfig.class})
@TestPropertySource(locations = { "classpath:application.yml" })
public class AuthorityTest extends AbstractMapTest {
  public static final String USER_NAME= "admin";
  public static final String USER_PASSWORD = "YjdsqGfhjkm2019";
  public static final String USER_BAD_NAME= "admin12";
  public static final String USER_BAD_PASSWORD = "121212";

  @Autowired
  GameWrapper gameWrapper;

  @Autowired
  SessionFactory sessionFactory;

  @Autowired
  AuthenticationProvider authenticationProvider;

  public AuthorityTest setGameWrapper(GameWrapper gameWrapper) {
    this.gameWrapper = gameWrapper;
    return this;
  }

  public void innerDoTest() {
    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_NAME, USER_PASSWORD, null));
    } catch (Throwable th){
      Assert.isTrue( false,"Авторизация администратором не прошла");
    }

    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_BAD_NAME, USER_PASSWORD, null));
      Assert.isTrue(false, "Авторизация не верным пользователем прошла");
    } catch (Throwable th){
      Assert.isTrue(th instanceof BadCredentialsException,"Авторизация администратором не прошла");
    }

    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_NAME, USER_BAD_PASSWORD, null));
      Assert.isTrue(false, "Авторизация не верным пользователем прошла");
    } catch (Throwable th){
      Assert.isTrue(th instanceof BadCredentialsException,"Авторизация администратором не прошла");
    }
  }

  @Test
  public void doTest() {
    innerDoTest();
  }
}
