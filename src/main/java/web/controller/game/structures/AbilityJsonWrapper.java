package web.controller.game.structures;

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

  public static AbilityJsonWrapper fromEntity(AbilityInfo ability){
    return new AbilityJsonWrapper()
            .setTitle(ability.getName())
            .setDescription(ability.getDescription());
  }
  //===============================================================================

  public static List<AbilityJsonWrapper> listFromEntities(Collection<AbilityInfo> abilityInfos){
    return abilityInfos.stream()
            .map(ability -> AbilityJsonWrapper.fromEntity(ability))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
