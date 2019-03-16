package core.entity.warrior.base;

import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * Трасферный объект юнита (воина). Для сохранения в БД / восстановления
 */
public class WarriorDto {
  /**
   * оружие. мэп - названия оружия ## номер   + список названий артефактов в оружии
   */
  public Map<String, List<String>> weapons;

  /**
   * Код в базе
   */
  public Long databaseId;

  /**
   * Артефакты
   */
  public Set<String> artifacts;

  public WarriorDto setWeapons(Map<String, List<String>> weapons) {
    this.weapons = weapons;
    return this;
  }

  public WarriorDto setDatabaseId(Long databaseId) {
    this.databaseId = databaseId;
    return this;
  }

  public WarriorDto setArtifacts(Set<String> artifacts) {
    this.artifacts = artifacts;
    return this;
  }
}
