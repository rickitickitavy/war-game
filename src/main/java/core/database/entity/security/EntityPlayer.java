package core.database.entity.security;

import core.database.entity.base.BaseNamedEntity;
import core.database.entity.warrior.EntityWarrior;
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
@Entity(name = "Player")
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class EntityPlayer extends BaseNamedEntity {
  private Set<EntityRole> roles;
  private Date lockedUntil;
  private boolean enabled;
  private String passwordBlacke2;
  private Set<EntityWarrior> warriors = new HashSet<>();

  public EntityPlayer(String name, String password) {
    super(name);
    this.passwordBlacke2 = SecurityUtils.blake2(password);
    roles = new HashSet<>();
    enabled = false;
  }

  public EntityPlayer(){

  }
  //----------------------------------------------------------
  //----------------------------------------------------------

  /**
   * Роли пользователя
   * @return
   */
  @ManyToMany(cascade = CascadeType.DETACH)
  public Set<EntityRole> getRoles() {
    return roles;
  }

  public void setRoles(Set<EntityRole> roles) {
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
  public Set<EntityWarrior> getWarriors() {
    return warriors;
  }

  public void setWarriors(Set<EntityWarrior> warriors) {
    this.warriors = warriors;
  }
  //----------------------------------------------------------
}
