package core.database.service;

import api.core.Result;
import api.core.database.dao.SecurityDao;
import api.core.database.service.UserService;
import core.database.entity.security.RegisterUserRequest;
import core.database.entity.security.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.transaction.Transactional;

/**
 * реализация класса работы спользователями в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
public class UserServiceImpl implements UserService {

  @Autowired
  SecurityDao securityDao;

  @Override
  public Result<User> loadByName(String userName) {
    return securityDao.loadByName(userName);
  }
  //========================================================================================

  @Override
  public Result<RegisterUserRequest> registerUser(String userName, String password, String replyPassword, String eMail) {
    return null;
  }


  //========================================================================================

}
