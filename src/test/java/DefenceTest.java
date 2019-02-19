import api.core.Context;
import api.core.Result;
import api.entity.warrior.Warrior;
import api.entity.weapon.Weapon;
import api.enums.EventType;
import api.game.action.InfluenceResult;
import api.game.wraper.GameWrapper;
import api.geo.Coords;
import core.entity.warrior.Vityaz;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ContextConfiguration;
import org.springframework.test.context.junit4.SpringRunner;
import org.springframework.test.context.support.AnnotationConfigContextLoader;
import org.springframework.util.Assert;
import tests.abstracts.AbstractMapTest;
import tests.config.TestContextConfiguration;
import tests.test.warrior.*;
import tests.test.weapons.TestBow;
import tests.test.weapons.TestFixedBow;
import tests.test.weapons.TestSmallShield;
import tests.test.weapons.TestSword;

import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicInteger;

import static core.system.error.GameErrors.*;

/**
 * Проверка защиты воинов
 */
@RunWith(SpringRunner.class)
@SpringBootTest(classes = {DefenceTest.class})
@ContextConfiguration(loader = AnnotationConfigContextLoader.class, classes = TestContextConfiguration.class)
public class DefenceTest extends AbstractMapTest {

  @Autowired
  GameWrapper gameWrapper;

  public DefenceTest setGameWrapper(GameWrapper gameWrapper) {
    this.gameWrapper = gameWrapper;
    return this;
  }

  public void innerDoTest() {
    initMap(gameWrapper, "DefenceTest_user1", "DefenceTest_User2",
            new String[]{TestUnluckyVityaz.CLASS_NAME, TestArmoredVityaz.CLASS_NAME, TestArmoredVityaz.CLASS_NAME
                    , TestArmoredSkeleton.CLASS_NAME});
    Context context = gameWrapper.getCore().findGameContextByUID(gameContext).getResult();


    // Дадим воину 1 игрока 1 фиксированный лук
    Result<Weapon> weaponResult = gameWrapper.giveWeaponToWarrior(gameContext, player1, warrior1p1, TestFixedBow.CLASS_NAME);
    assertSuccess(weaponResult);
    String bowWarrior1p1 = weaponResult.getResult().getId();

    // Дадим воину 1 игрока 2 щит
    weaponResult = gameWrapper.giveWeaponToWarrior(gameContext, player2, warrior1p2, TestSmallShield.CLASS_NAME);
    assertSuccess(weaponResult);
    String bowWarrior1p2 = weaponResult.getResult().getId();


    // Игроки готовы
    assertSuccess(gameWrapper.playerReady(player1, true));
    assertSuccess(gameWrapper.playerReady(player2, true));

    // если первым ходитигрок 2, то передаем ход игроку 1
    gameWrapper.getPlayerOwnsTheRound(gameContext)
            .peak(player -> {
              if (player.getId().equals(player2)) {
                assertSuccess(gameWrapper.nextTurn(gameContext, player2));
              }
            });


    // Пробуем атаковать воином 1 игрока 1 воина 1 игрока 2. Это должно выйти. Урон должен составить урон лука - броня
    // = 9 - 3 = 6. Останется здоровья 20 - 6 = 14
    Result<InfluenceResult> attackResult = gameWrapper.attackWarrior(gameContext, player1, warrior1p1, warrior1p2, bowWarrior1p1);
    assertSuccess(attackResult);
    Assert.isTrue(attackResult.getResult().getTarget().getAttributes().getHealth() == 14, "Неверно нанесен урон с учетом брони"
            + attackResult.getResult().getTarget().getAttributes().getHealth());
    // на этом все. Игра кончилась.

    assertSuccess(gameWrapper.getCore().removeGameContext(gameContext));
  }

  @Test
  public void doTest() {
    innerDoTest();
  }
}