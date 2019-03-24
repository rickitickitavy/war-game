package tests.mock;

import api.core.Result;
import api.core.database.service.PlayerWarriorService;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;

import java.util.List;

/**
 * мок сервиса операций с воинами игрока
 */
public class PlayerWarriorServiceMock implements PlayerWarriorService {
  @Override
  public Result<List<PlayerWarrior>> findAllWarriors(String userName) {
    return null;
  }

  @Override
  public Result<PlayerWarrior> findWarriorByName(String userName, String warriorName) {
    return null;
  }

  @Override
  public Result<WarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return null;
  }

  @Override
  public Result<WarriorEquipment> loadWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return null;
  }

  @Override
  public Result<PlayerWarrior> saveWarrior(Player player, Warrior warrior) {
    return null;
  }

  @Override
  public Result<PlayerWarrior> loadWarrior(Player player, String warriorTitle) {
    return null;
  }
}
