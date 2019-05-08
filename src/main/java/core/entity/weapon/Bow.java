package core.entity.weapon;

import api.entity.graphics.GraphicsInfo;
import api.entity.graphics.ModelInfo;
import api.entity.graphics.Vector3;
import api.enums.WeaponClassEnum;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.UUID;

import static api.entity.graphics.ModelType.OBJ;

/**
 * Обычный меч
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class Bow extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Простой лук";
  public static final String SECOND_WEAPON_NAME = "острие лука";
  private final String OUID = "WepBow_" + UUID.randomUUID().toString();

  public Bow() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Простой лук. Двуручное оружие. При ближнем бое работает как кинжал";
    this.meleeMinDamage = 100;
    this.meleeMaxDamage = 300;
    this.rangedMinDamage = 100;
    this.rangedMaxDamage = 700;
    this.meleeAttackCost = 40;
    this.rangedAttackCost = 120;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = true;
    this.dealsMeleeDamage = true;
    this.minRangedAttackRange = 2;
    this.maxRangedAttackRange = 40;
    this.meleeAttackRange = 2;
    this.fadeRangeStart = 20;
    this.fadeDamagePercentPerLength = 3;
    this.neededHandsCountToTakeWeapon = 2;
    this.secondWeaponName = SECOND_WEAPON_NAME;
    this.graphicsInfo = new GraphicsInfo()
            .setBaseViewModel(
                    new ModelInfo()
                            .setMaterialsFile("models/weapons/simpleBow/bow.mtl")
                            .setModelFile("models/weapons/simpleBow/bow.obj")
                            .setModelType(OBJ)
                            .setScale(0.15F)
                            .setFloorLevel(0F)
                            .setCenter(new Vector3(0.2, 0, 0)));
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.SMALL_RANGED;
  }
}
