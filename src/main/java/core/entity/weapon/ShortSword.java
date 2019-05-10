package core.entity.weapon;

import api.enums.WeaponClassEnum;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

import static core.entity.weapon.WeaponsGraphicInfos.SHORT_SWORD;

/**
 * Короткий меч
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class ShortSword extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Короткий меч";
  private final String OUID = "WepShSwd_" + UUID.randomUUID().toString();

  public ShortSword() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Короткий меч. Ближний бой ";
    this.meleeMinDamage = 100;
    this.meleeMaxDamage = 400;
    this.meleeAttackCost = 30;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = false;
    this.dealsMeleeDamage = true;
    this.meleeAttackRange = 2;
    this.neededHandsCountToTakeWeapon = 1;
    this.graphicsInfo = SHORT_SWORD;

  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.SHORT_MELEE;
  }

}
