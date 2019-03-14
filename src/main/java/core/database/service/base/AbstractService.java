package core.database.service.base;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;

/**
 * Абстрактный сервис
 */
public abstract class AbstractService {
  @Autowired
  protected SessionFactory sessionFactory;

  /**
   * Получитьтекущую сессию
   * @return
   */
  protected Session getSession(){
    return sessionFactory.getCurrentSession();
  }
}
