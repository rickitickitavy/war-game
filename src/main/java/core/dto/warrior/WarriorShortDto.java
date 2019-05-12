package core.dto.warrior;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Трасферный объект юнита (воина). Для сохранения в БД / восстановления
 */
public class WarriorShortDto {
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

  public WarriorShortDto setWeapons(Map<String, List<String>> weapons) {
    this.weapons = weapons;
    return this;
  }

  public WarriorShortDto setWarriorBaseClass(String warriorBaseClass) {
    this.warriorBaseClass = warriorBaseClass;
    return this;
  }

  public WarriorShortDto setDatabaseId(Long databaseId) {
    this.databaseId = databaseId;
    return this;
  }

  public WarriorShortDto setArtifacts(Set<String> artifacts) {
    this.artifacts = artifacts;
    return this;
  }

  public WarriorShortDto setTitle(String title) {
    this.title = title;
    return this;
  }
}
