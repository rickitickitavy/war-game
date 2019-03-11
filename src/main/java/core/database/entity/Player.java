package core.database.entity;

import core.security.SecurityUtils;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

import javax.persistence.CascadeType;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.ManyToMany;
import java.util.Date;
import java.util.HashSet;
import java.util.Set;

/**
 * Пользователь
 */
@Entity
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class Player extends BaseNamedEntity {
  private Set<Role> roles;
  private Date lockedUntil;
  private boolean enabled;
  private String passwordBlacke2;

  public Player(String name, String password) {
    super(name);
    this.passwordBlacke2 = SecurityUtils.blake2(password);
    roles = new HashSet<>();
    enabled = false;
  }

  public Player(String name, String password, Long id) {
    this(name, password);
    this.setId(id);
  }

  public Player(){

  }

  /**
   * Роли пользователя
   * @return
   */
  @ManyToMany(cascade = CascadeType.DETACH)
  public Set<Role> getRoles() {
    return roles;
  }

  public void setRoles(Set<Role> roles) {
    this.roles = roles;
  }

  /**
   * Дата до которой заблокирован пользователь. Если не задана,то не заблокирован
   * @return
   */
  public Date getLockedUntil() {
    return lockedUntil;
  }

  public void setLockedUntil(Date lockedUntil) {
    this.lockedUntil = lockedUntil;
  }

  /**
   * Признак активности учетной запсис
   * @return
   */
  @Column(nullable = false)
  public boolean isEnabled() {
    return enabled;
  }

  public void setEnabled(boolean enabled) {
    this.enabled = enabled;
  }

  /**
   * Хэш от пароля пользователя по алгоритму BLAKE2
   * @return
   */
  public String getPasswordBlacke2() {
    return passwordBlacke2;
  }

  public void setPasswordBlacke2(String passwordBlacke2) {
    this.passwordBlacke2 = passwordBlacke2;
  }
}
