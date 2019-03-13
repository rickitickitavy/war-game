package tests.core;

import abstracts.AbstractRegistratorTest;
import api.core.Context;
import api.core.Result;
import api.entity.stuff.Artifact;
import api.entity.warrior.Warrior;
import api.entity.weapon.Weapon;
import api.game.map.Player;
import api.game.map.metadata.GameRules;
import api.game.wraper.GameWrapper;
import api.geo.Coords;
import config.TestContextConfiguration;
import core.entity.map.GameRulesImpl;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.context.support.AnnotationConfigContextLoader;
import org.springframework.util.Assert;
import tests.core.entity.artifact.TestArtifactRainbowArrowForWarrior;
import tests.core.entity.weapons.TestShortSword;

/**
 * Проверка сериализации и восстановления воинов на техническом контексте.
 */
@RunWith(SpringRunner.class)
@SpringBootTest(classes = {SerializeWarriorOnTechnicalContextTest.class})
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = TestContextConfiguration.class)
public class SerializeWarriorOnTechnicalContextTest extends AbstractRegistratorTest {

  @Autowired
  GameWrapper gameWrapper;

  protected String player1;
  protected String gameContext;
  protected String warrior1p1;

  public SerializeWarriorOnTechnicalContextTest setGameWrapper(GameWrapper gameWrapper) {
    this.gameWrapper = gameWrapper;
    return this;
  }

  public void innerDoTest() {
    initMap(gameWrapper);
    Result<Context> contextResult = gameWrapper.createTechnicalContext(gameContext);
    gameContext = context.getContextId();

    Result<Player> playerResult = gameWrapper.login(player1Name);
    assertSuccess(playerResult);
    player1 = playerResult.getResult().getId();

    playerResult = gameWrapper.login(player2Name);
    assertSuccess(playerResult);
    player2 = playerResult.getResult().getId();

    GameRules rules = new GameRulesImpl(2, 2, 1, 50, 200, 2, 600, 30);
    Result<Context> contextResult = gameWrapper.createGame(player1, rules, "testMap.xml", "test-game2", false);
    assertSuccess(contextResult);
    gameContext = contextResult.getResult().getContextId();

    playerResult = gameWrapper.connectToGame(player2, gameContext);
    assertSuccess(playerResult);

    Result<Warrior> warriorResult = gameWrapper.createWarrior(gameContext, player1, warriorClasses[0]
            , new Coords(200, 400));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Гоша 1");
    warrior1p1 = warriorResult.getResult().getId();

    // Дадим воину 1 игрока 1 меч
    Result<Weapon> weaponResult = gameWrapper.giveWeaponToWarrior(gameContext, player1, warrior1p1, TestShortSword.CLASS_NAME);
    assertSuccess(weaponResult);
    String sword1Warrior1p1 = weaponResult.getResult().getId();

    // Дадим воину 1 игрока 1 второй меч
    weaponResult = gameWrapper.giveWeaponToWarrior(gameContext, player1, warrior1p1, TestShortSword.CLASS_NAME);
    assertSuccess(weaponResult);
    String sword2Warrior1p1 = weaponResult.getResult().getId();
    Warrior warrior1p1Impl = (Warrior)weaponResult.getResult().getOwner();
    // проверим, что меча 2
    Assert.isTrue(warrior1p1Impl.getWeapons().size() == 2, String.format("Воин 1 игрока 1 имеет не 2 меча (%s)", warrior1p1Impl.getWeapons().size()));

    // Дадим воину артефакты
    Result<Artifact<Warrior>> artifactResult = gameWrapper.giveArtifactToWarrior(gameContext, player1, warrior1p1, TestArtifactRainbowArrowForWarrior.CLASS_NAME);
    assertSuccess(artifactResult);

    // выполним сериализацию воина 1 игрока 1
    String serializedWarrior = warrior1p1Impl.serializeToJson();
    Assert.isTrue("{\"weapons\":{\"Тестовый короткий меч##1\":[],\"Тестовый короткий меч##0\":[]},\"warriorBaseClass\":\"Тестовый  витязь\",\"artifacts\":[\"Золотая стрела удачи 2 ур\"],\"title\":\"Гоша 1\"}"
    .equals(serializedWarrior),"Неверно сериализован воин 1 игрока 1");
    // на этом все. Игра кончилась.

    assertSuccess(gameWrapper.getCore().removeGameContext(gameContext));
  }

  @Test
  public void doTest() {
    innerDoTest();
  }
}