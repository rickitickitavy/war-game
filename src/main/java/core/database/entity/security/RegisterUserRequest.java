package core.database.entity.security;

import core.database.entity.base.BaseNamedEntity;
import core.security.SecurityUtils;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

import javax.persistence.Column;
import javax.persistence.Entity;
import java.util.Date;

/**
 * запрос на регистрацию пользователя
 */
@Entity
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class RegisterUserRequest extends BaseNamedEntity {
  private Date created;
  private String passwordBlacke2;
  private String eMail;
  private String confirmCode;

  public RegisterUserRequest(String name, String password, String eMail, String confirmCode) {
    super(name);
    this.passwordBlacke2 = SecurityUtils.blake2(password);
    this.eMail = eMail;
    this.confirmCode = confirmCode;
    this.created = new Date();
  }

  public RegisterUserRequest(){
    created = new Date();
  }
  //----------------------------------------------------------
  //----------------------------------------------------------

  /**
   * Хэш от пароля пользователя по алгоритму BLAKE2
   * @return
   */
  public String getPasswordBlacke2() {
    return passwordBlacke2;
  }

  public RegisterUserRequest setPasswordBlacke2(String passwordBlacke2) {
    this.passwordBlacke2 = passwordBlacke2;
    return this;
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

  public RegisterUserRequest seteMail(String eMail) {
    this.eMail = eMail;
    return this;
  }
  //----------------------------------------------------------

  /**
   * дата и время создания записи
   * @return
   */
  public Date getCreated() {
    return created;
  }

  public RegisterUserRequest setCreated(Date created) {
    this.created = created;
    return this;
  }
  //----------------------------------------------------------

  /**
   * Проверочная последовательность для подтверждения пользователя по ссылке, отправленной на почту
   * @return
   */
  public String getConfirmCode() {
    return confirmCode;
  }

  public RegisterUserRequest setConfirmCode(String confirmCode) {
    this.confirmCode = confirmCode;
    return this;
  }
  //----------------------------------------------------------
  //----------------------------------------------------------


}
