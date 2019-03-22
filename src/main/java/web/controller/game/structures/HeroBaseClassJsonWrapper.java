package web.controller.game.structures;

import api.entity.warrior.WarriorBaseClassInfo;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Класс - обертка для сериализации базовых классов воинов в JSON
 */
public class HeroBaseClassJsonWrapper {
  private String title;
  private String description;
  private List<AbilityJsonWrapper> abilities;
  private List<SpellJsonWrapper> spells;

  //===============================================================================
  //===============================================================================

  /**
   * Название
   *
   * @return
   */
  public String getTitle() {
    return title;
  }

  public HeroBaseClassJsonWrapper setTitle(String title) {
    this.title = title;
    return this;
  }
  //===============================================================================

  /**
   * Описание
   *
   * @return
   */
  public String getDescription() {
    return description;
  }

  public HeroBaseClassJsonWrapper setDescription(String description) {
    this.description = description;
    return this;
  }
  //===============================================================================

  /**
   * Способности
   *
   * @return
   */
  public List<AbilityJsonWrapper> getAbilities() {
    return abilities;
  }

  public HeroBaseClassJsonWrapper setAbilities(List<AbilityJsonWrapper> abilities) {
    this.abilities = abilities;
    return this;
  }
  //===============================================================================

  /**
   * заклинания
   *
   * @return
   */
  public List<SpellJsonWrapper> getSpells() {
    return spells;
  }

  public HeroBaseClassJsonWrapper setSpells(List<SpellJsonWrapper> spells) {
    this.spells = spells;
    return this;
  }
  //===============================================================================

  public static HeroBaseClassJsonWrapper fromEntity(WarriorBaseClassInfo warriorBaseClass) {
    return new HeroBaseClassJsonWrapper()
            .setAbilities(AbilityJsonWrapper.listFromEntities(warriorBaseClass.getAbilitiesInfo()))
            .setSpells(SpellJsonWrapper.listFromEntities(warriorBaseClass.getSpellsInfo()))
            .setTitle(warriorBaseClass.getName())
            .setDescription(warriorBaseClass.getDescription());


  }
  //===============================================================================

  public static List<HeroBaseClassJsonWrapper> listFromEntities(List<WarriorBaseClassInfo> warriorBaseClasses) {
    return warriorBaseClasses.stream()
            .map(warriorBaseClass -> HeroBaseClassJsonWrapper.fromEntity(warriorBaseClass))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
