package core.database.entity.security;

import core.database.entity.base.BaseNamedEntity;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

import javax.persistence.Entity;

/**
 * Сущность роли в базе
 */
@Entity(name = "Role")
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class EntityRole extends BaseNamedEntity {
  public EntityRole(String name) {
    super(name);
  }

  public EntityRole() {
    super();
  }
}
