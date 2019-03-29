package core.database.entity.security;

import core.database.entity.base.BaseNamedEntity;
import core.database.entity.warrior.PlayerWarrior;
import core.security.SecurityUtils;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

import javax.persistence.*;
import java.util.Date;
import java.util.HashSet;
import java.util.Set;

/**
 * Пользователь
 */
@Entity
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class User extends BaseNamedEntity {
  private Set<Role> roles;
  private Date lockedUntil;
  private boolean enabled;
  private String passwordBlacke2;
  private Set<PlayerWarrior> warriors = new HashSet<>();
  private String eMail;

  public User(String name, String password) {
    super(name);
    this.passwordBlacke2 = SecurityUtils.blake2(password);
    roles = new HashSet<>();
    enabled = false;
  }

  public User(){

  }
  //----------------------------------------------------------
  //----------------------------------------------------------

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
  //----------------------------------------------------------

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
  //----------------------------------------------------------

  /**
   * Признак активности учетной запсиси
   * @return
   */
  @Column(nullable = false)
  public boolean isEnabled() {
    return enabled;
  }

  public void setEnabled(boolean enabled) {
    this.enabled = enabled;
  }
  //----------------------------------------------------------

  /**
   * Хэш от пароля пользователя по алгоритму BLAKE2
   * @return
   */
  @Column(length = 128, nullable = false)
  public String getPasswordBlacke2() {
    return passwordBlacke2;
  }

  public void setPasswordBlacke2(String passwordBlacke2) {
    this.passwordBlacke2 = passwordBlacke2;
  }
  //----------------------------------------------------------

  /**
   * Воины
   * @return
   */
  @OneToMany(fetch = FetchType.LAZY, orphanRemoval = true, mappedBy = "player")
  public Set<PlayerWarrior> getWarriors() {
    return warriors;
  }

  public void setWarriors(Set<PlayerWarrior> warriors) {
    this.warriors = warriors;
  }
  //----------------------------------------------------------

  /**
   * адрес электронной почты
   * @return
   */
  @Column(length = 128)
  public String geteMail() {
    return eMail;
  }

  public User seteMail(String eMail) {
    this.eMail = eMail;
    return this;
  }
  //----------------------------------------------------------
}
