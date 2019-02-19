package api.enums;

import java.util.Arrays;

public enum ArmorClassEnum {
  ARMOR_0("Нет", 0, 6),
  ARMOR_1("легкая", 1, 8),
  ARMOR_2("Средняя", 2, 12),
  ARMOR_3("Тяжелая", 3, 15),
  ARMOR_4("Великая", 4, 20),
  ARMOR_5("Легендарная", 5, 30)
  ;

  private int armorValue;
  private int moveCost;
  private String title;

  public int getArmorValue() {
    return armorValue;
  }

  public int getMoveCost() {
    return moveCost;
  }

  public String getTitle(){
    return title;
  }

  /**
   * Класс брони, измененный на заданное значение брони
   * @return
   */
  public ArmorClassEnum add(int delta){
    int armor = armorValue + delta;
    if (armor > ArmorClassEnum.values().length - 1){
      armor = ArmorClassEnum.values().length - 1;
    }
    final int fArmor = armor;
    return Arrays.stream(ArmorClassEnum.values()).filter(armorClassEnum -> armorClassEnum.armorValue == fArmor).findFirst().get();
  }

  /**
   * Класс брони, измененный на заданное значение брони
   * @return
   */
  public ArmorClassEnum add(ArmorClassEnum delta){
    return add(delta.getArmorValue());
  }

  private ArmorClassEnum(String title, int armorValue, int moveCost){
    this.title = title;
    this.armorValue = armorValue;
    this.moveCost = moveCost;
  }


}
