package tests.core.entity.weapons;

import api.enums.WeaponClassEnum;
import core.entity.weapon.AbstractWeaponImpl;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

/**
 * Обычный меч с фиксированным уроном
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class TestFixedSword extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Тестовый фиксированный меч";
  private final String OUID = "WepSwd_" + UUID.randomUUID().toString();

  public TestFixedSword() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Простой меч. Ближний бой ";
    this.meleeMinDamage = 500;
    this.meleeMaxDamage = 500;
    this.meleeAttackCost = 40;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = false;
    this.dealsMeleeDamage = true;
    this.meleeAttackRange = 2;
    this.neededHandsCountToTakeWeapon = 1;
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.MELEE;
  }

}
