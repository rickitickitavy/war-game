package tests.rest;

import abstracts.AbstractRegistratorTest;
import boot.config.DatabaseConfiguration;
import boot.config.security.SecurityConfig;
import config.TestContextConfiguration;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.context.support.AnnotationConfigContextLoader;
import org.springframework.test.context.web.WebAppConfiguration;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.util.Assert;
import tests.Consts;
import web.controller.game.GameApiRest;

/**
 * тест REST
 */
@RunWith(SpringRunner.class)
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = {TestContextConfiguration.class, DatabaseConfiguration.class, SecurityConfig.class})
@TestPropertySource(locations = { "classpath:application.yml" })
@WebMvcTest(controllers = GameApiRest.class, secure = true)
@WebAppConfiguration
public class RestEditArmyTest extends AbstractRegistratorTest {

  @Autowired
  AuthenticationProvider authenticationProvider;

//  @Autowired
//  private WebApplicationContext webAppContext;
  @Autowired
  private MockMvc mvc;

  private void doLogin() {
    try {
      SecurityContextHolder.getContext().setAuthentication(
              authenticationProvider.authenticate(
                      new UsernamePasswordAuthenticationToken(
                              Consts.USER_NAME
                              , Consts.USER_PASSWORD
                              , null)));
    } catch (Throwable th) {
      Assert.isTrue(false, "Авторизация администратором не прошла");
    }
  }
  //======================================================================================================

  private void doLogout() {
    SecurityContextHolder.clearContext();
  }
  //======================================================================================================

  public RestEditArmyTest innerDoTest() {
    doLogin();



    doLogout();
    return this;
  }

  @Test
  public void test(){
    innerDoTest();
  }
}
