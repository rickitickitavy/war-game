package tests.rest;

import abstracts.AbstractRegistratorTest;
import api.game.wraper.GameWrapper;
import boot.config.DatabaseConfiguration;
import boot.config.security.SecurityConfig;
import com.google.gson.GsonBuilder;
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
import org.springframework.util.Assert;
import tests.Consts;
import web.controller.base.ResultResponse;
import web.controller.game.GameApiRest;
import web.controller.game.structures.PlayerHeroJsonWrapper;
import web.controller.game.structures.SpellJsonWrapper;
import web.controller.game.structures.WeaponJsonWrapper;

import java.util.List;

/**
 * тест REST
 */
@RunWith(SpringRunner.class)
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = {TestContextConfiguration.class, DatabaseConfiguration.class, SecurityConfig.class})
@TestPropertySource(locations = { "classpath:application.yml" })
@WebMvcTest(controllers = GameApiRest.class, secure = true)
//@WebAppConfiguration
public class RestEditArmyTest extends AbstractRegistratorTest {

  @Autowired
  AuthenticationProvider authenticationProvider;

  @Autowired
  GameWrapper gameWrapper;

  @Autowired
  GameApiRest gameApiRest;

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

    // создадим технический контекст
    String restResult = gameApiRest.createTechnicalContext();
    ResultResponse rr = new GsonBuilder().create().fromJson(restResult, ResultResponse.class);
    Assert.isTrue(rr != null, "Ответ на запрос временного контекста не является объектом" );
    Assert.isTrue(!rr.isFailed(), rr.getErrorMessage());
    String contextId = rr.getResult();

    // запросим всех воинов игрока
    restResult = gameApiRest.getWarriorsList(contextId);
    rr = new GsonBuilder().create().fromJson(restResult, ResultResponse.class);
    Assert.isTrue(rr != null, "Ответ на запрос воинов игрока не является объектом" );
    Assert.isTrue(!rr.isFailed(), rr.getErrorMessage());

    // запросим базовые классы воинов
    restResult = gameApiRest.getBaseWarriorClasses(contextId);
    rr = new GsonBuilder().create().fromJson(restResult, ResultResponse.class);
    Assert.isTrue(rr != null, "Ответ на запрос базовых классов воинов не является объектом" );
    Assert.isTrue(!rr.isFailed(), rr.getErrorMessage());
    ClassesList classesList = new GsonBuilder().create().fromJson("{classesList:" +rr.getResult() +"}", ClassesList.class);
    Assert.isTrue(classesList !=null, "Парсинг классов неверен");
    Assert.isTrue(classesList.classesList.size() >= 10, "Парсинг классов неверен. мало классов");

    // запросим базовые классы вооружения
    restResult = gameApiRest.getWeaponClasses(contextId);
    rr = new GsonBuilder().create().fromJson(restResult, ResultResponse.class);
    Assert.isTrue(rr != null, "Ответ на запрос базовых классов Оружия не является объектом" );
    Assert.isTrue(!rr.isFailed(), rr.getErrorMessage());
    WeaponsList weaponsList = new GsonBuilder().create().fromJson("{weaponsList:" +rr.getResult() +"}", WeaponsList.class);
    Assert.isTrue(weaponsList !=null, "Парсинг классов оружия неверен");
    Assert.isTrue(weaponsList.weaponsList.size() >= 11, "Парсинг классов оружия неверен. мало классов");

    // запросим базовые классы вооружения
    restResult = gameApiRest.getPlayerSpells(contextId);
    rr = new GsonBuilder().create().fromJson(restResult, ResultResponse.class);
    Assert.isTrue(rr != null, "Ответ на запрос заклинаний игрока не является объектом" );
    Assert.isTrue(!rr.isFailed(), rr.getErrorMessage());
    PlayerSpellsList spellsList = new GsonBuilder().create().fromJson("{spellsList:" +rr.getResult() +"}", PlayerSpellsList.class);
    Assert.isTrue(spellsList !=null, "Парсинг классов заклинаний игрока неверен");
    Assert.isTrue(spellsList.spellsList.size() >= 5, "Парсинг заклинаний неверен. мало классов");

    doLogout();
    return this;
  }

  public class ClassesList {
    public List<PlayerHeroJsonWrapper> classesList;
  }

  public class WeaponsList {
    public List<WeaponJsonWrapper> weaponsList;
  }

  public class PlayerSpellsList {
    public List<SpellJsonWrapper> spellsList;
  }

  @Test
  public void test(){
    initMap(gameWrapper);
    innerDoTest();
  }
}
