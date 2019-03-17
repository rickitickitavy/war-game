package tests.database;

import abstracts.AbstractMapTest;
import api.core.Context;
import api.core.Result;
import api.core.database.service.PlayerWarriorService;
import api.entity.stuff.Artifact;
import api.entity.warrior.Warrior;
import api.entity.weapon.Weapon;
import api.game.wraper.GameWrapper;
import api.geo.Coords;
import boot.config.DatabaseConfiguration;
import boot.config.security.SecurityConfig;
import config.TestContextConfiguration;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;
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
import tests.core.entity.artifact.TestArtifactEmptyForWarrior;
import tests.core.entity.artifact.TestArtifactRainbowArrowForWarrior;
import tests.core.entity.warrior.TestArmoredSkeleton;
import tests.core.entity.weapons.TestFixedSword;
import tests.core.entity.weapons.TestShortSword;

import static core.system.error.GameErrors.*;

/**
 * Проверка Пользователей и авторизации
 */
@RunWith(SpringRunner.class)
@SpringBootTest(classes = {AuthorityAndDatabaseTest.class})
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = {TestContextConfiguration.class, DatabaseConfiguration.class, SecurityConfig.class})
@TestPropertySource(locations = {"classpath:application.yml"})
public class AuthorityAndDatabaseTest extends AbstractMapTest {
  private static final String USER_NAME = "admin";
  private static final String USER_PASSWORD = "YjdsqGfhjkm2019";
  private static final String USER_BAD_NAME = "admin12";
  private static final String USER_BAD_PASSWORD = "121212";
  private static final String WARRIOR_NAME = "Гоша 1";
  private static final String EQUIPMENT_NAME = "круть";
  private static final String EQUIPMENT2_NAME = "лох";

  @Autowired
  GameWrapper gameWrapper;

  @Autowired
  SessionFactory sessionFactory;

  @Autowired
  AuthenticationProvider authenticationProvider;

  @Autowired
  PlayerWarriorService playerWarriorService;

  private Context gameContext;


  public AuthorityAndDatabaseTest setGameWrapper(GameWrapper gameWrapper) {
    this.gameWrapper = gameWrapper;
    return this;
  }

  public void innerDoLoginTest() {
    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_BAD_NAME, USER_PASSWORD, null));
      Assert.isTrue(false, "Авторизация не верным пользователем прошла");
    } catch (Throwable th) {
      Assert.isTrue(th instanceof BadCredentialsException, "Авторизация администратором не прошла");
    }

    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_NAME, USER_BAD_PASSWORD, null));
      Assert.isTrue(false, "Авторизация не верным пользователем прошла");
    } catch (Throwable th) {
      Assert.isTrue(th instanceof BadCredentialsException, "Авторизация администратором не прошла");
    }

    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_NAME, USER_PASSWORD, null));
    } catch (Throwable th) {
      Assert.isTrue(false, "Авторизация администратором не прошла");
    }

  }

  public void innerDoMapTest() {
    initMap(gameWrapper);

    // Создадим технический контекст
    Result<Context> contextResult = gameWrapper.createTechnicalContext(USER_NAME);
    assertSuccess(contextResult);
    gameContext = contextResult.getResult();

    // Создадим воина на технической карте
    Result<Warrior> warriorResult = gameWrapper.createWarrior(
            gameContext.getContextId()
            , player1
            , TestArmoredSkeleton.classInfo.getName()
            , new Coords(200, 400));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle(WARRIOR_NAME);
    warrior1p1 = warriorResult.getResult().getId();

    // Дадим воину 1 игрока 1 меч
    Result<Weapon> weaponResult = gameWrapper.giveWeaponToWarrior(gameContext.getContextId(), player1, warrior1p1, TestShortSword.CLASS_NAME);
    assertSuccess(weaponResult);
    String sword1Warrior1p1 = weaponResult.getResult().getId();

    // Дадим воину 1 игрока 1 второй меч
    weaponResult = gameWrapper.giveWeaponToWarrior(gameContext.getContextId(), player1, warrior1p1, TestFixedSword.CLASS_NAME);
    assertSuccess(weaponResult);
    String sword2Warrior1p1 = weaponResult.getResult().getId();
    Warrior warrior1p1Impl = (Warrior) weaponResult.getResult().getOwner();
    // проверим, что меча 2
    Assert.isTrue(warrior1p1Impl.getWeapons().size() == 2, String.format("Воин 1 игрока 1 имеет не 2 меча (%s)", warrior1p1Impl.getWeapons().size()));

    // Дадим воину артефакты
    Result<Artifact<Warrior>> artifactResult = gameWrapper.giveArtifactToWarrior(gameContext.getContextId(), player1, warrior1p1, TestArtifactRainbowArrowForWarrior.CLASS_NAME);
    assertSuccess(artifactResult);
    String artifact1_p1_w1 = artifactResult.getResult().getId();

    // сохраним аммуницию до сохранения воина
    warriorResult = gameWrapper.saveWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT_NAME);
    Assert.isTrue(warriorResult.isFail(WARRIOR_RECORD_NOT_FOUND), "Загружена аммуниция для не загруженного воина");

    // сохраним в базу воина
    warriorResult = gameWrapper.saveWarrior(gameContext.getContextId(), player1, warrior1p1);
    assertSuccess(warriorResult);
    Result<PlayerWarrior> playerWarriorResult = playerWarriorService.loadWarrior(gameWrapper.getCore().findUserByName(player1).getResult(), warrior1p1Impl.getTitle());
    assertSuccess(playerWarriorResult);

    // Повторно сохраним в базу воина
    warriorResult = gameWrapper.saveWarrior(gameContext.getContextId(), player1, warrior1p1);
    assertSuccess(warriorResult);
    playerWarriorResult = playerWarriorService.loadWarrior(gameWrapper.getCore().findUserByName(player1).getResult(), warrior1p1Impl.getTitle());
    assertSuccess(playerWarriorResult);
    // проверим, что в базе есть эти записи
    playerWarriorResult = playerWarriorService.findWarriorByName(player1, warrior1p1Impl.getTitle());
    assertSuccess(playerWarriorResult);

    // сохраним аммуницию
    warriorResult = gameWrapper.saveWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT_NAME);
    assertSuccess(warriorResult);
    // проверим, что в базе есть эти записи
    Result<WarriorEquipment> warriorEquipmentResult = playerWarriorService.loadWarriorEquipment(gameWrapper.getCore().findUserByName(player1).getResult(), warrior1p1Impl, EQUIPMENT_NAME);
    assertSuccess(warriorEquipmentResult);

    // Еще дадим воину артефакт
    artifactResult = gameWrapper.giveArtifactToWarrior(gameContext.getContextId(), player1, warrior1p1, TestArtifactEmptyForWarrior.CLASS_NAME);
    assertSuccess(artifactResult);

    // Еще раз сохраним в базу
    warriorResult = gameWrapper.saveWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT_NAME);
    assertSuccess(warriorResult);
    // проверим, что в базе есть эти записи
    playerWarriorResult = playerWarriorService.findWarriorByName(player1, warrior1p1Impl.getTitle());
    assertSuccess(playerWarriorResult);
    Assert.isTrue(playerWarriorResult.getResult() != null, "Не найденазапись с воином");

    // Уберем у воина один меч и один артефакт
    assertSuccess(gameWrapper.dropWeaponByWarrior(gameContext.getContextId(), USER_NAME, warrior1p1, sword2Warrior1p1));
    assertSuccess(gameWrapper.dropArtifactByWarrior(gameContext.getContextId(), USER_NAME, warrior1p1, artifact1_p1_w1));

    // Сохраним еще однин набор аммуниции
    warriorResult = gameWrapper.saveWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT2_NAME);
    assertSuccess(warriorResult);
    // проверим, что в базе есть эти записи
    warriorEquipmentResult = playerWarriorService.loadWarriorEquipment(gameWrapper.getCore().findUserByName(player1).getResult(), warrior1p1Impl, EQUIPMENT2_NAME);
    assertSuccess(warriorEquipmentResult);

    // Пробуем logout
    assertSuccess(gameWrapper.logout(player1));

    // пробуем создать технический контекст.Должен бытьотказтаккаквыполнен логаут
    contextResult = gameWrapper.createTechnicalContext(USER_NAME);
    Assert.isTrue(contextResult.isFail(USER_NOT_LOGGED_IN), "Контекст создан разлогиненным пользователем");
  }

  private void doInnerLoadWarriorTest() {
    // теперь делаем логин
    try {
      authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(USER_NAME, USER_PASSWORD, null));
    } catch (Throwable th) {
      Assert.isTrue(false, "Авторизация администратором не прошла");
    }

    // Создадим технический контекст
    Result<Context> contextResult = gameWrapper.createTechnicalContext(USER_NAME);
    assertSuccess(contextResult);
    gameContext = contextResult.getResult();

    // Грузим аммуницию для не загруженного еще воина. Должен быть отказ
    Result<Warrior> warriorResult = gameWrapper.loadWarriorEquipment(gameContext.getContextId(), USER_NAME, WARRIOR_NAME, EQUIPMENT_NAME);
    Assert.isTrue(warriorResult.isFail(WARRIOR_NOT_FOUND_AT_PLAYER_BY_NAME), "Загружена аммуниция для несуществующего воина");

    // пробуем загрузить не существующего воина
    warriorResult = gameWrapper.loadWarrior(gameContext.getContextId(), USER_NAME, "qqq", new Coords(100, 100));
    Assert.isTrue(warriorResult.isFail(WARRIOR_RECORD_NOT_FOUND), "Загружен не существующий воин");

    // грузим в него воина из БД. Должен быть успех
    warriorResult = gameWrapper.loadWarrior(gameContext.getContextId(), USER_NAME, WARRIOR_NAME, new Coords(100, 100));
    assertSuccess(warriorResult);
    Assert.isTrue(gameWrapper.getCore().findUserByName(player1).getResult().getWarriors().size() == 1
            , "Игрок не имеет загруженного воина");
    warrior1p1 = warriorResult.getResult().getId();
    Assert.isTrue(warriorResult.getResult().getTitle().equals(WARRIOR_NAME), "Не загруженио имя воина");
    Assert.isTrue(warriorResult.getResult().getWarriorBaseClass().getTitle().equals(TestArmoredSkeleton.classInfo.getName()), "Не загруженио имя воина");


    // Загрузим для загруженного воина несуществующую аммуницию
    warriorResult = gameWrapper.loadWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, "wewewe");
    Assert.isTrue(warriorResult.isFail(WARRIOR_EQUIPMENT_NOT_FOUND), "Загружена аммуниция для несуществующего воина");

    // Загрузим для загруженного воина нормальную аммуницию
    warriorResult = gameWrapper.loadWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT_NAME);
    assertSuccess(warriorResult);
    // Проверим вооружение
    Assert.isTrue(warriorResult.getResult().getWeapons().size() == 2, "Загружено не все вооружение");
    Assert.isTrue((warriorResult.getResult().getWeapons().get(0).getTitle().equalsIgnoreCase(TestFixedSword.CLASS_NAME)
                    && warriorResult.getResult().getWeapons().get(1).getTitle().equalsIgnoreCase(TestShortSword.CLASS_NAME))
                    || (warriorResult.getResult().getWeapons().get(0).getTitle().equalsIgnoreCase(TestShortSword.CLASS_NAME)
                    && warriorResult.getResult().getWeapons().get(1).getTitle().equalsIgnoreCase(TestFixedSword.CLASS_NAME))
            , "Не верно загружено оружие  ");

    // Проверим артефакты
    Assert.isTrue(warriorResult.getResult().getArtifacts().getResult().size() == 2, "Загружено не все артефакты");
    Assert.isTrue((warriorResult.getResult().getArtifacts().getResult().get(0).getTitle().equalsIgnoreCase(TestArtifactRainbowArrowForWarrior.CLASS_NAME)
                    && warriorResult.getResult().getArtifacts().getResult().get(1).getTitle().equalsIgnoreCase(TestArtifactEmptyForWarrior.CLASS_NAME))
                    || (warriorResult.getResult().getArtifacts().getResult().get(0).getTitle().equalsIgnoreCase(TestArtifactEmptyForWarrior.CLASS_NAME)
                    && warriorResult.getResult().getArtifacts().getResult().get(1).getTitle().equalsIgnoreCase(TestArtifactRainbowArrowForWarrior.CLASS_NAME))
            , "Не верно загружены артефакты");

    // Загрузим второй набор амуниции поверх имеющегося
    warriorResult = gameWrapper.loadWarriorEquipment(gameContext.getContextId(), USER_NAME, warrior1p1, EQUIPMENT2_NAME);
    assertSuccess(warriorResult);
    // Проверим вооружение
    Assert.isTrue(warriorResult.getResult().getWeapons().size() == 1, "Загружено не все вооружение");
    Assert.isTrue(warriorResult.getResult().getWeapons().get(0).getTitle().equalsIgnoreCase(TestShortSword.CLASS_NAME)
            , "Не верно загружено оружие  ");

    // Проверим артефакты
    Assert.isTrue(warriorResult.getResult().getArtifacts().getResult().size() == 1, "Загружено не все артефакты");
    Assert.isTrue(warriorResult.getResult().getArtifacts().getResult().get(0).getTitle().equalsIgnoreCase(TestArtifactEmptyForWarrior.CLASS_NAME)
            , "Не верно загружены артефакты  ");


  }

  @Test
  public void doTest() {

    player1 = USER_NAME;

    innerDoLoginTest();

    innerDoMapTest();

    doInnerLoadWarriorTest();
  }
}
