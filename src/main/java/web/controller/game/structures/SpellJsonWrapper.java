package web.controller.game.structures;

import api.entity.magic.SpellInfo;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Класс-обертка для сериализации в JSON описания заклинания
 */
public class SpellJsonWrapper {
  private String title;
  private String description;
  private int magicCost;
  private int actionPoints;

  //===============================================================================
  //===============================================================================


  /**
   * Название
   * @return
   */
  public String getTitle() {
    return title;
  }

  public SpellJsonWrapper setTitle(String title) {
    this.title = title;
    return this;
  }
  //===============================================================================

  /**
   * Описание
   * @return
   */
  public String getDescription() {
    return description;
  }

  public SpellJsonWrapper setDescription(String description) {
    this.description = description;
    return this;
  }
  //===============================================================================

  /**
   * Стоимость в единицах магии
   * @return
   */
  public int getMagicCost() {
    return magicCost;
  }

  public SpellJsonWrapper setMagicCost(int magicCost) {
    this.magicCost = magicCost;
    return this;
  }
  //===============================================================================

  /**
   * стоимость в единицах действия
   * @return
   */
  public int getActionPoints() {
    return actionPoints;
  }

  public SpellJsonWrapper setActionPoints(int actionPoints) {
    this.actionPoints = actionPoints;
    return this;
  }
  //===============================================================================
  //===============================================================================

  public static SpellJsonWrapper fromEntity(SpellInfo spell){
    return new SpellJsonWrapper()
            .setTitle(spell.getName())
            .setDescription(spell.getDescription())
            .setActionPoints(spell.getActionPointsCost())
            .setMagicCost(spell.getMannaCost());
  }
  //===============================================================================

  public static List<SpellJsonWrapper> listFromEntities(List<SpellInfo> spells){
    return spells.stream()
            .map(spell -> SpellJsonWrapper.fromEntity(spell))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
