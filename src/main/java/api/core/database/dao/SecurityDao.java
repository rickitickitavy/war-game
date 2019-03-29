package api.core.database.dao;

import api.core.Result;
import core.database.entity.security.RegisterUserRequest;
import core.database.entity.security.User;

/**
 * Доступ к данным в базе для безопасности и всем, что связано с пользователями
 */
public interface SecurityDao {
  /**
   * Загрузить пользователя по имени
   * @param userName
   * @return   существующий пользователь, либо ошибка
   */
  Result<User> loadByName(String userName);

  /**
   * Создание записи регистрации пользователя
   * @param userName
   * @param password
   * @param eMail
   * @return
   */
  Result<RegisterUserRequest> saveRegisterUserRequest(String userName, String password, String eMail);

  /**
   * Найти не просроченный запрос на создание пользователя по почте
   * @param eMail
   * @return
   */
  Result<RegisterUserRequest> findLiveRegisterUserRequestByeMail(String eMail);

  /**
   * Найти не просроченный запрос на создание пользователя по почте
   * @param UserName
   * @return
   */
  Result<RegisterUserRequest> findLiveRegisterUserRequestByUsername(String UserName);

  /**
   * Найти пользователя по почте
   *
   * @param eMail
   * @return
   */
  Result<User> findUserByeMail(String eMail);

  /**
   * Найти пользователя по имени.
   *
   * @param userName
   * @return   - ошибку , либо результат поиска
   */
  Result<User> findUserByName(String userName);

}
