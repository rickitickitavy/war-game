package core.entity.weapon;

import api.entity.graphics.GraphicsInfo;
import api.entity.graphics.ModelInfo;
import api.enums.ArmorClassEnum;
import api.enums.WeaponClassEnum;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

import static api.entity.graphics.ModelType.OBJ;

/**
 * маленький щит
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class SmallShield extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Маленький круглый щит";
  private final String OUID = "WepShield_" + UUID.randomUUID().toString();

  public SmallShield() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Маленький круглый щит";
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = false;
    this.dealsMeleeDamage = true;
    this.meleeAttackRange = 1;
    this.neededHandsCountToTakeWeapon = 1;
    this.armorClass = ArmorClassEnum.ARMOR_1;
    this.defenceCost = 20;
    this.graphicsInfo = new GraphicsInfo()
            .setBaseViewModel(
                    new ModelInfo()
                            .setMaterialsFile("models/weapons/smallVikingShield/vikingshield.mtl")
                            .setModelFile("models/weapons/smallVikingShield/vikingshield.obj")
                            .setModelType(OBJ)
                            .setScale(1F)
                            .setFloorLevel(0F));
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.SMALL_SHIELD;
  }

  @Override
  public int getDefenceProbability(WeaponClassEnum weaponClass) {
    switch (weaponClass) {
      case SMALL_SHIELD:
        return 45;
      case SHORT_MELEE:
      case MELEE:
        return 35;
      case LONG_MELEE:
        return 10;
      case LARGE_SHIELD:
        return 26;
      case HAVY_MELEE:
        return 5;
      default:
        return 0;
    }
  }
}
