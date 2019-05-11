package core.entity.warrior.base;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Трасферный объект юнита (воина). Содержит максимум информации для передачи на клиента
 */
public class WarriorFullDataDto {
  /**
   * оружие. мэп - названия оружия ## номер   + список названий артефактов в оружии
   */
  public Map<String, List<String>> weapons;

  /**
   * базовый класс
   */
  public String warriorBaseClass;

  /**
   * Код в базе
   */
  public Long databaseId;

  /**
   * Артефакты
   */
  public Set<String> artifacts;

  /**
   * Имя воина
   */
  public String title;

  public WarriorFullDataDto setWeapons(Map<String, List<String>> weapons) {
    this.weapons = weapons;
    return this;
  }

  public WarriorFullDataDto setWarriorBaseClass(String warriorBaseClass) {
    this.warriorBaseClass = warriorBaseClass;
    return this;
  }

  public WarriorFullDataDto setDatabaseId(Long databaseId) {
    this.databaseId = databaseId;
    return this;
  }

  public WarriorFullDataDto setArtifacts(Set<String> artifacts) {
    this.artifacts = artifacts;
    return this;
  }

  public WarriorFullDataDto setTitle(String title) {
    this.title = title;
    return this;
  }
}
