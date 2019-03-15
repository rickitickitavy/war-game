package core.database.service;

import api.core.Result;
import api.core.database.service.UserService;
import core.database.entity.security.User;
import core.database.service.base.AbstractService;
import core.system.error.GameErrors;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;

import static core.system.ResultImpl.fail;
import static core.system.ResultImpl.success;

/**
 * реализация класса работы спользователями в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
public class UserServiceImpl extends AbstractService implements UserService{

  private static final String FIND_USER_BY_NAME_QUERY="from User where name = :userName";

  @Override
  public Result<User> loadByName(String userName) {
    return success(true)
            .mapSafe(o -> {
              User entityPlayer = (User)getSession()
                      .createQuery(FIND_USER_BY_NAME_QUERY)
                      .setParameter("userName", userName)
                      .uniqueResult();
              return entityPlayer == null
              ? fail(GameErrors.USER_UNKNOWN_NAME.getError(userName))
              : success(entityPlayer);
            });
  }
}
