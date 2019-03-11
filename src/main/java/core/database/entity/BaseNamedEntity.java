package core.database.entity;

import javax.persistence.*;

/**
 * Базовый класс для именованных сущностей
 */
@MappedSuperclass
public class BaseNamedEntity {
  private Long id;
  private String name;

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  @Column(nullable = false, length = 64)
  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public BaseNamedEntity(String name){
    this.name = name;
  }

  public BaseNamedEntity(String name, Long id){
    this(name);
    this.id = id;
  }

  public BaseNamedEntity(){

  }

}
