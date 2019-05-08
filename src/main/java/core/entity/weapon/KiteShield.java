package core.entity.weapon;

import api.entity.graphics.GraphicsInfo;
import api.entity.graphics.ModelInfo;
import api.entity.graphics.Vector3;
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
public class KiteShield extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Большой рыцарский щит";
  private final String OUID = "WepShield_" + UUID.randomUUID().toString();

  public KiteShield() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "защита:</br>ближний бой";
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = false;
    this.dealsMeleeDamage = true;
    this.meleeAttackRange = 1;
    this.neededHandsCountToTakeWeapon = 1;
    this.armorClass = ArmorClassEnum.ARMOR_1;
    this.defenceCost = 30;
    this.graphicsInfo = new GraphicsInfo()
            .setBaseViewModel(
                    new ModelInfo()
                            .setMaterialsFile("models/weapons/kiteShield/kiteshield.mtl")
                            .setModelFile("models/weapons/kiteShield/kiteshield.obj")
                            .setModelType(OBJ)
                            .setScale(1F)
                            .setFloorLevel(0F)
                            .setRotationX((float) Math.PI / 2F)
                            .setCenter(new Vector3(0, 0.015D / 0.07D, 0))
            );
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.LARGE_SHIELD;
  }

  @Override
  public int getDefenceProbability(WeaponClassEnum weaponClass) {
    switch (weaponClass) {
      case SMALL_SHIELD:
        return 65;
      case SHORT_MELEE:
      case MELEE:
        return 45;
      case LONG_MELEE:
        return 20;
      case LARGE_SHIELD:
        return 26;
      case HAVY_MELEE:
        return 25;
      default:
        return 0;
    }
  }
}
