package core.database.dao;

import api.core.Result;
import api.core.database.dao.SecurityDao;
import core.database.dao.base.AbstractDao;
import core.database.entity.security.RegisterUserRequest;
import core.database.entity.security.User;
import core.security.SecurityUtils;
import core.system.error.GameErrors;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import java.util.Date;

import static core.system.ResultImpl.fail;
import static core.system.ResultImpl.success;

/**
 * Обеспечивает доступ к объектам БД, связанным с пользователями и безопасностью
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class SecurityDaoImpl extends AbstractDao implements SecurityDao {

  private static final String FIND_USER_BY_NAME_QUERY="from User where name = :userName";
  private static final String FIND_USER_BY_EMAIL_QUERY="from User where eMail = :eMail";
  private static final String FIND_REGISTER_USER_REQUEST_BY_EMAIL_QUERY="from RegisterUserRequest where eMail = :eMail and created > :created";
  private static final String FIND_REGISTER_USER_REQUEST_BY_NAME_QUERY="from RegisterUserRequest where name = :userName and created > :created";

  @Value("${core.security.register.timeout:600}")
  public static int REGISTER_USER_REQUEST_TIMEOUT;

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
  //========================================================================================

  @Override
  public Result<RegisterUserRequest> saveRegisterUserRequest(String userName, String password, String eMail) {
    return success(true)
            .mapSafe(o -> {
              RegisterUserRequest request = new RegisterUserRequest(userName
                      , SecurityUtils.blake2(password)
                      , eMail
                      , SecurityUtils.blake2Free(256, userName + "##" + password + "##" + eMail + "##" + new Date()));
              getSession().save(request);
              return success(request);
            });
  }
  //========================================================================================

  @Override
  public Result<RegisterUserRequest> findLiveRegisterUserRequestByeMail(String eMail) {
    return success(true)
            .mapSafe(o -> {
              RegisterUserRequest registerUserRequest = (RegisterUserRequest)getSession()
                      .createQuery(FIND_REGISTER_USER_REQUEST_BY_EMAIL_QUERY)
                      .setParameter("eMail", eMail)
                      .setParameter("created", new Date(new Date().getTime() - REGISTER_USER_REQUEST_TIMEOUT * 1000))
                      .uniqueResult();
              return success(registerUserRequest);
            });
  }
  //========================================================================================

  @Override
  public Result<RegisterUserRequest> findLiveRegisterUserRequestByUsername(String userName) {
    return success(true)
            .mapSafe(o -> {
              RegisterUserRequest registerUserRequest = (RegisterUserRequest)getSession()
                      .createQuery(FIND_REGISTER_USER_REQUEST_BY_NAME_QUERY)
                      .setParameter("userName", userName)
                      .setParameter("created", new Date(new Date().getTime() - REGISTER_USER_REQUEST_TIMEOUT * 1000))
                      .uniqueResult();
              return success(registerUserRequest);
            });
  }
  //========================================================================================

  @Override
  public Result<User> findUserByeMail(String eMail) {
    return success(true)
            .mapSafe(o -> {
              User user = (User)getSession()
                      .createQuery(FIND_USER_BY_EMAIL_QUERY)
                      .setParameter("eMail", eMail)
                      .uniqueResult();
              return success(user);
            });
  }
  //========================================================================================

  @Override
  public Result<User> findUserByName(String userName) {
    return success(true)
            .mapSafe(o -> {
              User user = (User)getSession()
                      .createQuery(FIND_USER_BY_NAME_QUERY)
                      .setParameter("userName", userName)
                      .uniqueResult();
              return success(user);
            });
  }
  //========================================================================================

}
