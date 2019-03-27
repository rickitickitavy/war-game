package web.controller.game.structures;

import api.entity.stuff.Artifact;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Класс-обертка для сериализации в JSON описания артефакта
 */
public class ArtifactJsonWrapper {
  private String title;
  private String description;
  private List<AbilityJsonWrapper> abilities;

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

  public ArtifactJsonWrapper setTitle(String title) {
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

  public ArtifactJsonWrapper setDescription(String description) {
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

  public ArtifactJsonWrapper setAbilities(List<AbilityJsonWrapper> abilities) {
    this.abilities = abilities;
    return this;
  }
  //===============================================================================

  public static ArtifactJsonWrapper fromEntity(Artifact artifact) {
    return new ArtifactJsonWrapper()
            .setTitle(artifact.getTitle())
            .setDescription(artifact.getDescription())
            .setAbilities(AbilityJsonWrapper.listFromEntities(artifact.getAbilities()));
  }
  //===============================================================================

  public static List<ArtifactJsonWrapper> listFromInfos(Collection<Artifact> artifacts) {
    return artifacts.stream()
            .map(artifact -> ArtifactJsonWrapper.fromEntity(artifact))
            .collect(Collectors.toList());
  }
  //===============================================================================

  public static List<ArtifactJsonWrapper> listFromEntities(Collection<Artifact> artifacts) {
    return artifacts.stream()
            .map(artifact -> ArtifactJsonWrapper.fromEntity(artifact))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
