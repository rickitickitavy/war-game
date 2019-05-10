package web.controller.game.structures;

import com.google.gson.GsonBuilder;
import core.database.entity.warrior.WarriorEquipment;
import core.entity.warrior.base.WarriorDto;

/**
 * Клас для обертывания экипировок воина
 */
public class WarriorEquipmentJsonWrapper {
  private Long id;
  private String name;
  private int cost;
  private WarriorDto stuff;

  public Long getId() {
    return id;
  }

  public WarriorEquipmentJsonWrapper setId(Long id) {
    this.id = id;
    return this;
  }

  public String getName() {
    return name;
  }

  public WarriorEquipmentJsonWrapper setName(String name) {
    this.name = name;
    return this;
  }

  public int getCost() {
    return cost;
  }

  public WarriorEquipmentJsonWrapper setCost(int cost) {
    this.cost = cost;
    return this;
  }

  public WarriorDto getSerializedJson() {
    return stuff;
  }

  public WarriorEquipmentJsonWrapper setSerializedJson(WarriorDto warriorDto) {
    this.stuff = warriorDto;
    return this;
  }

  private WarriorEquipmentJsonWrapper setSerializedJson(String json){
    stuff = new GsonBuilder().create().fromJson(json, WarriorDto.class);
    return this;
  }

  public static WarriorEquipmentJsonWrapper fromEntity(WarriorEquipment source){
    return new WarriorEquipmentJsonWrapper()
            .setCost(source.getCost())
            .setId(source.getId())
            .setName(source.getName())
            .setSerializedJson(source.getSerializedJson());
  }
}
