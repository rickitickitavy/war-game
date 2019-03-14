package core.database.entity.warrior;

import core.database.entity.base.BaseNamedEntity;
import core.database.entity.security.EntityPlayer;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

import javax.persistence.Entity;
import javax.persistence.FetchType;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import java.util.HashSet;
import java.util.Set;

/**
 * сущности воинов. Каждый воин может иметь несколько видов омуниции
 */
@Entity(name = "Warrior")
@Cache(usage = CacheConcurrencyStrategy.TRANSACTIONAL)
public class EntityWarrior extends BaseNamedEntity {

  private EntityPlayer player;
  private Long expirience;
  private Integer deathCount;
  private Set<EntityWarriorEquipment> warriorEquipments;
  private String warriorBaseClassName;

  //----------------------------------------------------------

  public EntityWarrior(){
    deathCount = 0;
    expirience = 0L;
    warriorEquipments = new HashSet<>();
  }
  //----------------------------------------------------------

  public EntityWarrior(EntityPlayer entityPlayer, String warriorBaseClassName) {
    this();
    this.warriorBaseClassName = warriorBaseClassName;
    this.player = entityPlayer;
  }
  //----------------------------------------------------------
  //----------------------------------------------------------

  /**
   * игрок, которому принадлежит юнит
   * @return
   */
  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  public EntityPlayer getPlayer() {
    return player;
  }

  public void setPlayer(EntityPlayer player) {
    this.player = player;
  }
  //----------------------------------------------------------

  /**
   * Опыт юнита,накопленный с последней смерти
   * @return
   */
  public Long getExpirience() {
    return expirience;
  }

  public void setExpirience(Long expirience) {
    this.expirience = expirience;
  }
  //----------------------------------------------------------

  /**
   * счетчик смертей
   */
  public Integer getDeathCount() {
    return deathCount;
  }

  public void setDeathCount(Integer deathCount) {
    this.deathCount = deathCount;
  }
  //----------------------------------------------------------

  /**
   * варианты омуниции для этого воина
   * @return
   */
  @OneToMany(orphanRemoval = true, mappedBy = "warrior")
  public Set<EntityWarriorEquipment> getWarriorEquipments() {
    return warriorEquipments;
  }

  public void setWarriorEquipments(Set<EntityWarriorEquipment> warriorEquipments) {
    this.warriorEquipments = warriorEquipments;
  }
  //----------------------------------------------------------

  /**
   * Название базового класса воина
   * @return
   */
  public String getWarriorBaseClassName() {
    return warriorBaseClassName;
  }

  public void setWarriorBaseClassName(String warriorBaseClassName) {
    this.warriorBaseClassName = warriorBaseClassName;
  }
  //----------------------------------------------------------


}
