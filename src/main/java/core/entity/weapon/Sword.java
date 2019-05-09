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
public class Sword extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Простой меч";
  private final String OUID = "WepSwd_" + UUID.randomUUID().toString();

  public Sword() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Простой меч. Ближний бой ";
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
    this.graphicsInfo = new GraphicsInfo()
            .setBaseViewModel(
                    new ModelInfo()
                            .setMaterialsFile("models/weapons/longSwordOfSun/longswordofsun.mtl")
                            .setModelFile("models/weapons/longSwordOfSun/longswordofsun.obj")
                            .setModelType(OBJ)
                            .setScale(7F)
                            .setFloorLevel(0F)
                            .setRotationX(-0.7F)
                            .setRotationY(0.52F)
                            .setRotationZ(0.5F)
                            .setCenter(new Vector3(0, -0.035D / 0.07D, 0))
            )
            .setCountOnForm(4);

  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.MELEE;
  }


}
