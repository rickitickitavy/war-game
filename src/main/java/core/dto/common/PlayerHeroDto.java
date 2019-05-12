package core.dto.common;

import core.database.entity.warrior.PlayerWarrior;
import core.dto.warrior.WarriorEquipmentDto;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

/**
 * Класс для сериализации ответа на запрос списка воинов, созданных и сохраненных игроком
 * Передавать нужно лист этих классов
 */
public class PlayerHeroDto {
  private String title;
  private String baseClassName;
  private Set<WarriorEquipmentDto> equipments;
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

  public PlayerHeroDto setTitle(String title) {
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

  public PlayerHeroDto setBaseClassName(String baseClassName) {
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

  public PlayerHeroDto setExpirience(int expirience) {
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

  public PlayerHeroDto setDeathCount(int deathCount) {
    this.deathCount = deathCount;
    return this;
  }
  //===============================================================================


  /**
   * пары название экипировки - сериализованные данные экипировки
   *
   * @return
   */
  public Set<WarriorEquipmentDto> getEquipments() {
    return equipments;
  }

  public PlayerHeroDto setEquipments(Set<WarriorEquipmentDto> equipments) {
    this.equipments = equipments;
    return this;
  }
  //===============================================================================

  public static PlayerHeroDto fromEntity(PlayerWarrior playerWarrior) {
    return new PlayerHeroDto()
            .setBaseClassName(playerWarrior.getWarriorBaseClassName())
            .setDeathCount(playerWarrior.getDeathCount())
            .setExpirience(playerWarrior.getExpirience().intValue())
            .setTitle(playerWarrior.getName())
            .setEquipments(playerWarrior.getWarriorEquipments()
                    .stream()
                    .map(warriorEquipment -> WarriorEquipmentDto.fromEntity(warriorEquipment))
                    .collect(Collectors.toSet()));
  }
  //===============================================================================

  public static List<PlayerHeroDto> listFromEntity(List<PlayerWarrior> playerWarriors) {
    return playerWarriors.stream()
            .map(playerWarrior -> fromEntity(playerWarrior))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
