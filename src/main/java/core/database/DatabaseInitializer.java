package core.database;


import core.database.entity.security.EntityPlayer;
import core.database.entity.security.EntityRole;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Set;

@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class DatabaseInitializer {
  private static final Logger logger = LoggerFactory.getLogger(DatabaseInitializer.class);

  public static final String ROLES_COUNTER = "select count(id) as cnt from Role";
  public static final String ROLES_ALL = "from Role";
  public static final String USERS_COUNTER = "select count(id) as cnt from Player";

  public static final String[] roleNames = new String[]{"ADMIN", "PLAYER"};

  @Autowired
  SessionFactory sessionFactory;

  @Transactional(Transactional.TxType.REQUIRED)
  public void initDatabase() {
    Session session = sessionFactory.getCurrentSession();
    Set<EntityRole> roles = new HashSet<>();

    if ((Long) session.createQuery(ROLES_COUNTER).uniqueResult() == 0) {
      // инитим роли
      logger.warn("Роли пусты. Заполнение справочника ролей");
      Arrays.stream(roleNames).forEach(roleName -> {
        EntityRole role = new EntityRole(roleName);
        role.setId((Long) session.save(role));
        roles.add(role);
      });
      session.flush();
    } else {
      // грузанем все роли
      roles.addAll(session.createQuery(ROLES_ALL).list());
    }

    if ((Long) session.createQuery(USERS_COUNTER).uniqueResult() == 0) {
      // инитим пользователя-админа
      logger.warn("Пользователи пусты. Создадим администратора");
      EntityPlayer player = new EntityPlayer("admin", "YjdsqGfhjkm2019");
      player.setRoles(roles);
      session.save(player);
      session.flush();
    }
  }
}
