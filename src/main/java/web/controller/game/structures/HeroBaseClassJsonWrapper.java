package web.controller.game.structures;

import api.entity.graphics.GraphicsInfo;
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
  private GraphicsInfo graphicsInfo;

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

  public GraphicsInfo getGraphicsInfo() {
    return graphicsInfo;
  }
  //===============================================================================

  public HeroBaseClassJsonWrapper setGraphicsInfo(GraphicsInfo graphicsInfo) {
    this.graphicsInfo = graphicsInfo;
    return this;
  }
  //===============================================================================

  public static HeroBaseClassJsonWrapper fromInfo(WarriorBaseClassInfo warriorBaseClass) {
    return new HeroBaseClassJsonWrapper()
            .setAbilities(AbilityJsonWrapper.listFromInfos(warriorBaseClass.getAbilitiesInfo()))
            .setSpells(SpellJsonWrapper.listFromInfos(warriorBaseClass.getSpellsInfo()))
            .setTitle(warriorBaseClass.getName())
            .setDescription(warriorBaseClass.getDescription())
            .setGraphicsInfo(warriorBaseClass.getGraphicsInfo());


  }
  //===============================================================================

  public static List<HeroBaseClassJsonWrapper> listFromInfos(List<WarriorBaseClassInfo> warriorBaseClasses) {
    return warriorBaseClasses.stream()
            .map(warriorBaseClass -> HeroBaseClassJsonWrapper.fromInfo(warriorBaseClass))
            .collect(Collectors.toList());
  }
  //===============================================================================

}
