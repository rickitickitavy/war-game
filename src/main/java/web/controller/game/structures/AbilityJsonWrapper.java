package web.controller.game.structures;

import api.entity.ability.Ability;
import api.entity.ability.AbilityInfo;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Класс-обертка для сериализации в JSON описания способности
 */
public class AbilityJsonWrapper {
  private String title;
  private String description;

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

  public AbilityJsonWrapper setTitle(String title) {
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

  public AbilityJsonWrapper setDescription(String description) {
    this.description = description;
    return this;
  }
  //===============================================================================

  public static AbilityJsonWrapper fromInfo(AbilityInfo ability) {
    return new AbilityJsonWrapper()
            .setTitle(ability.getName())
            .setDescription(ability.getDescription());
  }
  //===============================================================================

  public static List<AbilityJsonWrapper> listFromInfos(Collection<AbilityInfo> abilityInfos) {
    return abilityInfos.stream()
            .map(ability -> AbilityJsonWrapper.fromInfo(ability))
            .collect(Collectors.toList());
  }
  //===============================================================================

  public static List<AbilityJsonWrapper> listFromEntities(Collection<Ability> abilities) {
    return abilities.stream()
            .map(ability -> new AbilityJsonWrapper()
                    .setTitle(ability.getTitle())
                    .setDescription(ability.getDescription()))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
