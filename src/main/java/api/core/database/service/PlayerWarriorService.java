package api.core.database.service;

import api.core.Result;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.EntityWarrior;
import core.database.entity.warrior.EntityWarriorEquipment;

import java.util.List;

/**
 * Сервис работы с воинами и обмундированием для пользователя
 */
public interface PlayerWarriorService {

  /**
   * Получить всех воинов и все варианты аммуниции каждого для игрока
   * @return
   */
  Result<List<EntityWarrior>> findAllWarriors(String userName);

  /**
   * Получить по имени воина и все варианты его аммуниции
   * @return
   */
  Result<EntityWarrior> findWarriorByName(String userName, String warriorName);

  /**
   * Сохранить аммуницию воина
   * @param player
   * @param warrior
   * @param warriorEquipmentName
   * @return
   */
  Result<EntityWarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName);


}
