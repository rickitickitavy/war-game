package abstracts;

import api.core.Result;
import api.game.wraper.GameWrapper;
import core.entity.magic.SpellLighting;
import org.springframework.util.Assert;
import tests.core.entity.artifact.TestArtifactCapitansSabreForPlayer;
import tests.core.entity.artifact.TestArtifactHealinFialForPlayer;
import tests.core.entity.artifact.TestArtifactHugeHummerForPlayer;
import tests.core.entity.artifact.TestArtifactRainbowArrowForWarrior;
import tests.core.entity.magic.*;
import tests.core.entity.warrior.*;
import tests.core.entity.weapons.*;

/**
 * Класс-предок базовой карты теста. Регистрирует тестовых воинов, магию, артефакты, оружие
 */
public abstract class AbstractRegistratorTest {
  public void initMap(GameWrapper gameWrapper) {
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

  }

  protected String extractError(Result result) {
    return result.isFail() ? result.getError().getMessage() : "";
  }

  protected void assertSuccess(Result operatioinResult) {
    String msg = operatioinResult.isFail() ? operatioinResult.getError().getMessage() : "";
    Assert.isTrue(operatioinResult.isSuccess(), msg);
  }


}
