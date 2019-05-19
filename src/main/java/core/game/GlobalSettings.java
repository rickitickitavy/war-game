package core.game;

import org.springframework.stereotype.Component;

@Component
public class GlobalSettings {
  /**
   * Коэффициент увеличения общей стоимости после добавлоения нового предмета
   */
  private float weaponGoldCostGain = 1.4F;
  private float warriorGoldCostGain = 1.1F;

  public float getWeaponGoldCostGain() {
    return weaponGoldCostGain;
  }

  public void setWeaponGoldCostGain(float weaponGoldCostGain) {
    this.weaponGoldCostGain = weaponGoldCostGain;
  }

  public float getWarriorGoldCostGain() {
    return warriorGoldCostGain;
  }

  public void setWarriorGoldCostGain(float warriorGoldCostGain) {
    this.warriorGoldCostGain = warriorGoldCostGain;
  }
}
