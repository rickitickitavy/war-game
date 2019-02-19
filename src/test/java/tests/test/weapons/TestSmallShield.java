package tests.test.weapons;

import api.enums.ArmorClassEnum;
import api.enums.WeaponClassEnum;
import core.entity.weapon.AbstractWeaponImpl;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

/**
 * маленький щит
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class TestSmallShield extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "маленький круглый щит";
  private final String OUID = "WepShield_" + UUID.randomUUID().toString();

  public TestSmallShield() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Маленький круглый щит";
    this.meleeMinDamage = 0;
    this.meleeMaxDamage = 0;
    this.rangedMinDamage = 0;
    this.rangedMaxDamage = 0;
    this.meleeAttackCost = 0;
    this.rangedAttackCost = 0;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.canDealRangedDamage = false;
    this.minRangedAttackRange = 0;
    this.maxRangedAttackRange = 0;
    this.meleeAttackRange = 1;
    this.fadeRangeStart = 0;
    this.fadeDamagePercentPerLength = 0;
    this.neededHandsCountToTakeWeapon = 1;
    this.armorClass = ArmorClassEnum.ARMOR_1;
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.SMALL_SHIELD;
  }

}
