package core.database.service;

import api.core.Result;
import api.core.database.dao.SecurityDao;
import api.core.database.service.UserService;
import core.database.entity.security.RegisterUserRequest;
import core.database.entity.security.Role;
import core.database.entity.security.User;
import core.system.error.GameErrors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Profile;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;

import javax.transaction.Transactional;
import java.util.Collections;

import static core.system.ResultImpl.fail;
import static core.system.ResultImpl.success;

/**
 * реализация класса работы спользователями в БД
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
@Transactional(Transactional.TxType.REQUIRED)
@Profile("!mockDb")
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
    // проверка паролей
    return StringUtils.isEmpty(password.trim())
            || StringUtils.isEmpty(replyPassword.trim())
            || !password.equals(replyPassword)
            ? fail(GameErrors.USER_PASSWORDS_NOT_EQUALS.getError())
            : success(true)
            // заполненность имени пользователя
            .map(o -> StringUtils.isEmpty(userName.trim())
                    ? fail(GameErrors.USER_NAME_IS_EMPTY.getError())
                    : success(true))
            // заполненность электронной почты
            .map(o -> StringUtils.isEmpty(eMail.trim())
                    ? fail(GameErrors.USER_EMAIL_IS_EMPTY.getError())
                    : success(true))
            // проверка на повтор имени пользователя
            .map(o -> securityDao.findLiveRegisterUserRequestByUsername(userName))
            .map(o -> o != null
                    ? fail(GameErrors.USER_NAME_ALREADY_USED.getError(userName))
                    : success(true))
            .map(o -> securityDao.findUserByName(userName))
            .map(o -> o != null
                    ? fail(GameErrors.USER_NAME_ALREADY_USED.getError(userName))
                    : success(true))
            // проверка на повтор использования почты
            .map(o -> securityDao.findLiveRegisterUserRequestByeMail(eMail))
            .map(o -> o != null
                    ? fail(GameErrors.USER_EMAIL_ALREADY_USED.getError(eMail))
                    : success(true))
            .map(o -> securityDao.findUserByeMail(eMail))
            .map(o -> o != null
                    ? fail(GameErrors.USER_EMAIL_ALREADY_USED.getError(eMail))
                    : success(true))
            // проверки пройдены
            .map(o -> securityDao.saveRegisterUserRequest(userName, password, eMail));
  }
  //========================================================================================

  @Override
  public Result<User> confirmRegisterUser(String confirmCode) {
    return securityDao.findLiveRegisterUserRequestByConfirmCode(confirmCode)
            .map(registerUserRequest -> ((Result<RegisterUserRequest>) (registerUserRequest == null
                    ? fail(GameErrors.USER_CONFIRM_CODE_IS_OUTDATED.getError())
                    : success(registerUserRequest))))
            // ссылка действительна.
            .map(registerUserRequest -> securityDao.findRoleByName(Role.ROLE_PLAYER_NAME)
                    .map(role ->
                            // Создадим пользователя на основе записи запроса
                            securityDao.saveUser(((User) new User()
                                    .setName(registerUserRequest.getName()))
                                    .setPasswordBlacke2(registerUserRequest.getPasswordBlacke2())
                                    .setRoles(Collections.singleton(role))
                                    .seteMail(registerUserRequest.geteMail()))
                                    .map(user ->
                                            // удалим ненужную теперь запись о регистрации
                                            securityDao.removeRegisterUserRequest(registerUserRequest)
                                                    .map(registerUserRequest1 -> success(user)))
                    )

            );
  }
  //========================================================================================

}
