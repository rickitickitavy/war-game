package abstracts;

import api.core.Context;
import api.core.Result;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import api.game.map.metadata.GameRules;
import api.game.wraper.GameWrapper;
import api.geo.Coords;
import core.entity.magic.SpellLighting;
import core.entity.map.GameRulesImpl;
import org.assertj.core.util.Arrays;
import org.springframework.util.Assert;
import tests.core.entity.artifact.TestArtifactCapitansSabreForPlayer;
import tests.core.entity.artifact.TestArtifactHealinFialForPlayer;
import tests.core.entity.artifact.TestArtifactHugeHummerForPlayer;
import tests.core.entity.artifact.TestArtifactRainbowArrowForWarrior;
import tests.core.entity.magic.*;
import tests.core.entity.warrior.*;
import tests.core.entity.weapons.*;

/**
 * Класс авторизци двух пользователей, загрузка карты, создание по 2 невооруженных воина
 */
public abstract class AbstractMapTest {

  protected String player1;
  protected String player2;
  protected String gameContext;
  protected String warrior1p1;
  protected String warrior2p1;
  protected String warrior1p2;
  protected String warrior2p2;

  protected String extractError(Result result) {
    return result.isFail() ? result.getError().getMessage() : "";
  }

  protected void assertSuccess(Result operatioinResult) {
    String msg = operatioinResult.isFail() ? operatioinResult.getError().getMessage() : "";
    Assert.isTrue(operatioinResult.isSuccess(), msg);
  }

  public void initMap(GameWrapper gameWrapper, String player1Name, String player2Name, String... warriorClasses) {

//    gameWrapper.init();
    if (Arrays.isNullOrEmpty(warriorClasses) || warriorClasses.length < 4) {
      warriorClasses = new String[]{TestVityaz.classInfo.getName()
              , TestViking.classInfo.getName()
              , TestSkeleton.classInfo.getName()
              , TestSkeleton.classInfo.getName()};
    }

    // регистрируем классы воинов
    gameWrapper.getCore().registerWarriorBaseClass(TestSkeleton.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestViking.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestVityaz.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestArmoredVityaz.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestArmoredSkeleton.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestUnluckyVityaz.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestUnluckyVityaz.class);
    gameWrapper.getCore().registerWarriorBaseClass(TestVerwolfShaman.class);

    // регистрируем оружие
    gameWrapper.getCore().registerWeaponClass(TestBow.CLASS_NAME, TestBow.class);
    gameWrapper.getCore().registerWeaponClass(TestShortSword.CLASS_NAME, TestShortSword.class);
    gameWrapper.getCore().registerWeaponClass(TestFireBowOfRejuvenation.CLASS_NAME, TestFireBowOfRejuvenation.class);
    gameWrapper.getCore().registerWeaponClass(TestFixedSword.CLASS_NAME, TestFixedSword.class);
    gameWrapper.getCore().registerWeaponClass(TestFixedBow.CLASS_NAME, TestFixedBow.class);
    gameWrapper.getCore().registerWeaponClass(TestSmallShield.CLASS_NAME, TestSmallShield.class);
    gameWrapper.getCore().registerWeaponClass(TestGreatSmallShield.CLASS_NAME, TestGreatSmallShield.class);
    gameWrapper.getCore().registerWeaponClass(TestFixedBowOfPoison.CLASS_NAME, TestFixedBowOfPoison.class);

    // регистрируем артефакт для воина
    gameWrapper.getCore().registerArtifactForWarriorClass(TestArtifactRainbowArrowForWarrior.CLASS_NAME, TestArtifactRainbowArrowForWarrior.class);

    // регистрируем артефакты для игрока
    gameWrapper.getCore().registerArtifactForPlayerClass(TestArtifactHealinFialForPlayer.CLASS_NAME, TestArtifactHealinFialForPlayer.class);
    gameWrapper.getCore().registerArtifactForPlayerClass(TestArtifactHugeHummerForPlayer.CLASS_NAME, TestArtifactHugeHummerForPlayer.class);
    gameWrapper.getCore().registerArtifactForPlayerClass(TestArtifactCapitansSabreForPlayer.CLASS_NAME, TestArtifactCapitansSabreForPlayer.class);

    // Регистрируем заклинание игрока
    gameWrapper.getCore().registerSpellForPlayerClass(SpellLighting.spellinfo.getName(), SpellLighting.spellinfo);
    gameWrapper.getCore().registerSpellForPlayerClass(TestSpellCheckNoParameters.spellinfo.getName(), TestSpellCheckNoParameters.spellinfo);
    gameWrapper.getCore().registerSpellForPlayerClass(TestSpellCheckParameters.spellinfo.getName(), TestSpellCheckParameters.spellinfo);
    gameWrapper.getCore().registerSpellForPlayerClass(TestSpellPoisonLightingForPlayer.spellinfo.getName(), TestSpellPoisonLightingForPlayer.spellinfo);
    gameWrapper.getCore().registerSpellForPlayerClass(TestSpellHealingForPlayer.spellinfo.getName(), TestSpellHealingForPlayer.spellinfo);

    // регистрируем не даваемое никому заклинание
    gameWrapper.getCore().registerSpellForWarriorClass(TestSpellNotRegisteredForWarrior.spellinfo.getName(), TestSpellNotRegisteredForWarrior.spellinfo);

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

    warriorResult = gameWrapper.createWarrior(gameContext, player1, warriorClasses[1]
            , new Coords(800, 400));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Гоша 2");
    warrior2p1 = warriorResult.getResult().getId();

    warriorResult = gameWrapper.createWarrior(gameContext, player2, warriorClasses[2]
            , new Coords(200, 600));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Кеша 1");
    warrior1p2 = warriorResult.getResult().getId();

    warriorResult = gameWrapper.createWarrior(gameContext, player2, warriorClasses[3]
            , new Coords(800, 600));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Кеша 2");
    warrior2p2 = warriorResult.getResult().getId();

    assertSuccess(warriorResult);
  }
}
