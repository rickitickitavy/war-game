package api.core.database.dao;

import api.core.Result;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;

import java.util.List;

/**
 * DAO воины и обмундирование для пользователя
 */
public interface PlayerWarriorDao {
  /**
   * Получить всех воинов и все варианты аммуниции каждого для игрока
   * @return
   */
  Result<List<PlayerWarrior>> findAllWarriors(String userName);

  /**
   * Получить по имени воина и все варианты его аммуниции
   * @return
   */
  Result<PlayerWarrior> findWarriorByName(String userName, String warriorName);

  /**
   * Сохранить аммуницию воина
   * @param player
   * @param warrior
   * @param warriorEquipmentName
   * @return
   */
  Result<WarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName);

}
