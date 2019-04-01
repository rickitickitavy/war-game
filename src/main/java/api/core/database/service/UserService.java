package api.core.database.service;

import api.core.Result;
import core.database.entity.security.User;
import core.database.entity.security.UserAccountOperationRequest;

/**
 * Сервис работы с пользователями
 */
public interface UserService {

  /**
   * Загрузить пользователя по имени
   * @param userName
   * @return
   */
  Result<User> loadByName(String userName);

  /**
   * Обработка запроса не регистрацию полльзователя
   * @param userName
   * @param password
   * @param eMail
   * @return
   */
  Result<UserAccountOperationRequest> registerUser(String userName, String password, String replyPassword, String eMail);

  /**
   * Подтверждение регистрации пользователя. Проходитт по коду подтверждения, выданному при регистрации в методе
   * registerUser
   *
   * @param confirmCode
   * @return
   */
  Result<User> confirmRegisterUser(String confirmCode);

  /**
   * Восстановления доступа к учетной записи. Первая фаза.
   *
   * @param userName
   * @param eMail
   * @return
   */
  Result<UserAccountOperationRequest> restoreAccountAccessPhase1(String userName, String eMail);

}
