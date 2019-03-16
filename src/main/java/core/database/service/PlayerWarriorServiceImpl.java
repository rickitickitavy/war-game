package core.database.service;

import api.core.Result;
import api.core.database.service.PlayerWarriorService;
import api.core.database.service.UserService;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import core.database.entity.security.User;
import core.database.entity.warrior.PlayerWarrior;
import core.database.entity.warrior.WarriorEquipment;
import core.database.service.base.AbstractService;
import core.system.ResultImpl;
import core.system.error.GameErrors;
import org.hibernate.Session;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Profile;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;
import java.util.List;

import static core.system.ResultImpl.fail;
import static core.system.ResultImpl.success;

/**
 * Реализация сервиса работы с воинами игроков в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
@Profile("!mockDb")
public class PlayerWarriorServiceImpl extends AbstractService implements PlayerWarriorService {

  private static final String GET_ALL_WARRIORS_QUERY =
          "from PlayerWarrior ew " +
                  "where ew.player.name = :userName";

  private static final String GET_WARRIOR_FOR_USER_ID_AND_NAME_QUERY =
          "from PlayerWarrior ew " +
                  "where ew.player.id = :userId " +
                  "and ew.name = :warriorName";

  private static final String GET_WARRIOR_FOR_USER_NAME_AND_NAME_QUERY =
          "from PlayerWarrior ew " +
                  "where ew.player.name = :userName " +
                  "and ew.name = :warriorName";

  private static final String GET_EQUIPMENT_QUERY =
          "from WarriorEquipment we " +
                  "join we.warrior wr " +
                  "join wr.player pl" +
                  "where pl.name = :userName " +
                  "and wr.name = :warriorName " +
                  "and we.name = :equipmentName";

  @Autowired
  UserService userService;

  @Override
  public Result<List<PlayerWarrior>> findAllWarriors(String userName) {
    return success(true)
            .mapSafe(o -> success(getSession().createQuery(GET_ALL_WARRIORS_QUERY)
                    .setParameter("userName", userName)
                    .list()));
  }
  //------------------------------------------------------------------------------------------------------

  @Override
  public Result<PlayerWarrior> findWarriorByName(String userName, String warriorName) {
    return success(true)
            .mapSafe(o -> success(getSession().createQuery(GET_WARRIOR_FOR_USER_NAME_AND_NAME_QUERY)
                    .setParameter("userName", userName)
                    .setParameter("warriorName", warriorName)
                    .uniqueResult()));
  }
  //------------------------------------------------------------------------------------------------------

  @Override
  public Result<WarriorEquipment> saveWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return success(true)
            .mapSafe(o -> {
              final Session session = getSession();
              // Найдем запись воине
              PlayerWarrior entityWarrior = (PlayerWarrior) session.createQuery(GET_WARRIOR_FOR_USER_ID_AND_NAME_QUERY)
                      .setParameter("userId", player.getDatabaseId())
                      .setParameter("warriorName", warrior.getTitle())
                      .uniqueResult();
              return (entityWarrior == null
                      ? fail(GameErrors.SYSTEM_RUNTIME_ERROR.getError("fake"))
                      : ResultImpl.success(entityWarrior))
                      .mapFail(o1 -> // в базе еще нет структуры данного воина
                              // Создадим ее. Найдем запись плеера
                              userService.loadByName(player.getId())
                                      .map(user -> {
                                        // Создадим запись воина в БД
                                        PlayerWarrior newPlayerWarrior = new PlayerWarrior(user, warrior.getWarriorBaseClass().getTitle(), warrior.getTitle());
                                        newPlayerWarrior.setId((Long) session.save(newPlayerWarrior));
                                        return success(newPlayerWarrior);
                                      }))
                      // теперь сохраним саму конфигурацию аммуниции
                      .map(presentPlayerWarrior -> {
                        // если есть набораммунициистаким названием, то заменим его
                        for (WarriorEquipment entityWarriorEquipment : ((PlayerWarrior) presentPlayerWarrior).getWarriorEquipments()) {
                          if (entityWarriorEquipment.getName().equalsIgnoreCase(warriorEquipmentName)) {
                            entityWarrior.getWarriorEquipments().remove(entityWarriorEquipment);
                            session.remove(entityWarriorEquipment);
                            break;
                          }
                        }

                        WarriorEquipment warriorEquipment =
                                new WarriorEquipment((PlayerWarrior) presentPlayerWarrior
                                        , warriorEquipmentName
                                        , warrior.serializeEquipmentToJson());
                        session.saveOrUpdate(warriorEquipment);
                        session.saveOrUpdate(presentPlayerWarrior);
                        session.flush();
                        return success(warriorEquipment);
                      });
            });
  }
  //------------------------------------------------------------------------------------------------------

  @Override
  public Result<WarriorEquipment> loadWarriorEquipment(Player player, Warrior warrior, String warriorEquipmentName) {
    return success(true)
            .mapSafe(o -> {
              final Session session = getSession();
              WarriorEquipment warriorEquipment = (WarriorEquipment) session.createQuery(GET_EQUIPMENT_QUERY)
                      .setParameter("userName", player.getId())
                      .setParameter("warriorName", warrior.getTitle())
                      .setParameter("equipmentName", warriorEquipmentName)
                      .uniqueResult();
              return warriorEquipment == null
                      // "В игре %s не найден вариант аммуниции '%s' для воина '%s' игрока %s."
                      ? fail(GameErrors.WARRIOR_EQUIPMENT_NOT_FOUND.getError(
                      warrior.getContext().getGameName()
                      , warriorEquipmentName
                      , warrior.getTitle()
                      , player.getId()))
                      : success(warriorEquipment);
            });
  }
  //------------------------------------------------------------------------------------------------------

  @Override
  public Result<PlayerWarrior> saveWarrior(Player player, Warrior warrior) {
    return success(true)
            .mapSafe(o -> {
              Session session = getSession();
              PlayerWarrior playerWarrior = (PlayerWarrior) session
                      .createQuery(GET_WARRIOR_FOR_USER_ID_AND_NAME_QUERY)
                      .setParameter("userId", player.getId())
                      .setParameter("warriorName", warrior.getTitle())
                      .uniqueResult();
              if (playerWarrior == null) {
                // запись будет новая
                playerWarrior = new PlayerWarrior();
                // загоузим запись пользователя
                Result<User> userResult = userService.loadByName(player.getId());
                if (userResult.isFail()) {
                  // ошибка загрузки пользователя
                  return userResult;
                }
                playerWarrior.setPlayer(userResult.getResult());
              }

              // выставим прочие параметры
              playerWarrior.setName(warrior.getTitle());
              playerWarrior.setWarriorBaseClassName(warrior.getWarriorBaseClass().getTitle());

              // сохраним
              session.saveOrUpdate(playerWarrior);
              session.flush();

              return success(playerWarrior);
            });
  }
  //------------------------------------------------------------------------------------------------------

  @Override
  public Result<PlayerWarrior> loadWarrior(Player player, String warriorTitle) {
    return success(true)
            .mapSafe(o -> {
              Session session = getSession();
              PlayerWarrior playerWarrior = (PlayerWarrior) session
                      .createQuery(GET_WARRIOR_FOR_USER_ID_AND_NAME_QUERY)
                      .setParameter("userId", player.getId())
                      .setParameter("warriorName", warriorTitle)
                      .uniqueResult();

              return playerWarrior == null
                      // "В игре %s не найдена запись воина '%s' игрока %s."
                      ? fail(GameErrors.WARRIOR_RECORD_NOT_FOUND.getError(
                      player.findContext().getResult().getGameName()
                      , warriorTitle
                      , player.getId()))
                      : success(playerWarrior);
            });
  }
  //------------------------------------------------------------------------------------------------------

}
