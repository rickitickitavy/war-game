package web.controller.game.structures;

import core.database.entity.warrior.PlayerWarrior;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Класс для сериализации ответа на запрос списка воинов, созданных и сохраненных игроком
 * Передавать нужно лист этих классов
 */
public class PlayerHeroJsonWrapper {
  private String title;
  private String baseClassName;
  private Set<WarriorEquipmentJsonWrapper> equipments;
  private int expirience;
  private int deathCount;

  //===============================================================================
  //===============================================================================

  /**
   * Название воина
   *
   * @return
   */
  public String getTitle() {
    return title;
  }

  public PlayerHeroJsonWrapper setTitle(String title) {
    this.title = title;
    return this;
  }
  //===============================================================================

  /**
   * Название базового класса воина
   *
   * @return
   */
  public String getBaseClassName() {
    return baseClassName;
  }

  public PlayerHeroJsonWrapper setBaseClassName(String baseClassName) {
    this.baseClassName = baseClassName;
    return this;
  }
  //===============================================================================

  /**
   * Накопленный опыт
   *
   * @return
   */
  public int getExpirience() {
    return expirience;
  }

  public PlayerHeroJsonWrapper setExpirience(int expirience) {
    this.expirience = expirience;
    return this;
  }
  //===============================================================================

  /**
   * Кол-во смертей
   *
   * @return
   */
  public int getDeathCount() {
    return deathCount;
  }

  public PlayerHeroJsonWrapper setDeathCount(int deathCount) {
    this.deathCount = deathCount;
    return this;
  }
  //===============================================================================


  /**
   * пары название экипировки - сериализованные данные экипировки
   *
   * @return
   */
  public Set<WarriorEquipmentJsonWrapper> getEquipments() {
    return equipments;
  }

  public PlayerHeroJsonWrapper setEquipments(Set<WarriorEquipmentJsonWrapper> equipments) {
    this.equipments = equipments;
    return this;
  }
  //===============================================================================

  public static PlayerHeroJsonWrapper fromEntity(PlayerWarrior playerWarrior) {
    return new PlayerHeroJsonWrapper()
            .setBaseClassName(playerWarrior.getWarriorBaseClassName())
            .setDeathCount(playerWarrior.getDeathCount())
            .setExpirience(playerWarrior.getExpirience().intValue())
            .setTitle(playerWarrior.getName())
            .setEquipments(playerWarrior.getWarriorEquipments()
                    .stream()
                    .map(warriorEquipment -> WarriorEquipmentJsonWrapper.fromEntity(warriorEquipment))
                    .collect(Collectors.toSet()));
  }
  //===============================================================================

  public static List<PlayerHeroJsonWrapper> listFromEntity(List<PlayerWarrior> playerWarriors) {
    return playerWarriors.stream()
            .map(playerWarrior -> fromEntity(playerWarrior))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
