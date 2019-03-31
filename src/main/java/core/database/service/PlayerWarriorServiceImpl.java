package core.database.service;

import api.core.Result;
import api.core.database.dao.PlayerWarriorDao;
import api.core.database.service.PlayerWarriorService;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Profile;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;
import java.util.List;

/**
 * Реализация сервиса работы с воинами игроков в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
@Profile("!mockDb")
public class PlayerWarriorServiceImpl implements PlayerWarriorService {

  @Autowired
  PlayerWarriorDao playerWarriorDao;

  @Override
  public Result<List<PlayerWarrior>> findAllWarriors(String userName) {
    return playerWarriorDao.findAllWarriors(userName);
  }

  @Override
  public Result<PlayerWarrior> findWarriorByName(String userName, String warriorName) {
    return playerWarriorDao.findWarriorByName(userName, warriorName);
  }

  @Override
  public Result<WarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return playerWarriorDao.saveWarriorEquipment(player, warrior, warriorEquipmentName);
  }
}
