package core.database.service;

import api.core.Result;
import api.core.database.service.PlayerWarriorService;
import api.core.database.service.UserService;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.warrior.EntityWarrior;
import core.database.entity.warrior.EntityWarriorEquipment;
import core.database.service.base.AbstractService;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;
import java.util.List;
import java.util.Optional;

import static core.system.ResultImpl.success;

/**
 * Реализация сервиса работы с воинами игроков в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
public class PlayerWarriorServiceImpl extends AbstractService implements PlayerWarriorService {

  private static final String GET_ALL_WARRIORS_QUERY = "from EntityWarrior ew where ew.player.name = :userName";
  private static final String GET_WARRIOR_FOR_PLAYER_AND_NAME_QUERY = "from EntityWarrior ew where ew.player.id = :userId and ew.name = :warriorName";

  @Autowired
  UserService userService;

  @Override
  public Result<List<EntityWarrior>> findAllWarriors(String userName) {
    return success(true)
            .mapSafe(o -> success(getSession().createQuery(GET_ALL_WARRIORS_QUERY)
                    .setParameter("userName", userName)
                    .list()));
  }

  @Override
  public Result<EntityWarrior> findWarriorByName(String userName, String warriorName) {
    return null;
  }

  @Override
  public Result<EntityWarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return success(true)
            .mapSafe(o -> {
              final Session session = getSession();
              // Найдем запись воине
              EntityWarrior entityWarrior = (EntityWarrior) session.createQuery(GET_WARRIOR_FOR_PLAYER_AND_NAME_QUERY)
                      .setParameter("userId", player.getDatabaseId())
                      .setParameter("warriorName", warrior.getTitle())
                      .uniqueResult();
//              Result<>
              return (entityWarrior == null
                      ? Optional.ofNullable((Result<EntityWarrior>) null)
                      : Optional.ofNullable((Result<EntityWarrior>) success(entityWarrior)))
                      .orElse(// в базе еще нет структуры данного воина
                              // Создадим ее. Найдем запись плеера
                              userService.loadByName(player.getId())
                                      .map(entityPlayer -> {
                                        // Создадим запись воина в БД
                                        EntityWarrior newEntityWarrior = new EntityWarrior(entityPlayer, warrior.getWarriorBaseClass().getTitle());
                                        newEntityWarrior.setId((Long) session.save(newEntityWarrior));
                                        return success(newEntityWarrior);
                                      }))
                      // теперь сохраним саму конфигурацию аммуниции
                      .map(presentEntityWarrior -> {
                        EntityWarriorEquipment entityWarriorEquipment =
                                new EntityWarriorEquipment((EntityWarrior) presentEntityWarrior
                                        , warriorEquipmentName
                                        , warrior.serializeEquipmentToJson());
                        session.saveOrUpdate(entityWarriorEquipment);
                        session.saveOrUpdate(presentEntityWarrior);
                        session.flush();
                        return success(entityWarriorEquipment);
                      });
            });
  }
}
