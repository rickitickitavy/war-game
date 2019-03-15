package api.core.database.service;

import api.core.Result;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Сервис работы с воинами и обмундированием для пользователя
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public interface PlayerWarriorService {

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
