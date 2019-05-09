package core.entity.weapon;

import api.enums.WeaponClassEnum;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

import static core.entity.weapon.WeaponsGraphicInfos.SMALL_AXE;

/**
 * топор
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class Axe extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Топор";
  private final String OUID = "WepAxe_" + UUID.randomUUID().toString();

  public Axe() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Топор. Ближний и дальний бой ";
    this.meleeMinDamage = 100;
    this.meleeMaxDamage = 500;
    this.meleeAttackCost = 40;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = false;
    this.dealsMeleeDamage = true;
    this.meleeAttackRange = 2;
    this.neededHandsCountToTakeWeapon = 1;
    this.graphicsInfo = SMALL_AXE;

  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.MELEE;
  }


}
