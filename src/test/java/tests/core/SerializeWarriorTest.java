package tests.core;

import abstracts.AbstractMapTest;
import api.core.Context;
import api.core.Result;
import api.entity.stuff.Artifact;
import api.entity.warrior.Warrior;
import api.entity.weapon.Weapon;
import api.game.wraper.GameWrapper;
import config.TestContextConfiguration;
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
 * Проверка сериализации и восстановления воинов.
 */
@RunWith(SpringRunner.class)
@SpringBootTest(classes = {SerializeWarriorTest.class})
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = TestContextConfiguration.class)
public class SerializeWarriorTest extends AbstractMapTest {

  @Autowired
  GameWrapper gameWrapper;

  public SerializeWarriorTest setGameWrapper(GameWrapper gameWrapper) {
    this.gameWrapper = gameWrapper;
    return this;
  }

  public void innerDoTest() {
    initMap(gameWrapper, "WeaponsTest_user1", "WeaponsTest_User2");
    Context context = gameWrapper.getCore().findGameContextByUID(gameContext).getResult();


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