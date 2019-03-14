package api.core.database.service;

import api.core.Result;
import core.database.entity.security.EntityPlayer;

/**
 * Сервис работы с пользователями
 */
public interface UserService {

  /**
   * Загрузить пользователя по имени
   * @param userName
   * @return
   */
  Result<EntityPlayer> loadByName(String userName);

}
