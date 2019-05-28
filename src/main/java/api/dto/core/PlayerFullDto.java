package api.dto.core;

import api.dto.artifact.ArtifactDto;
import api.dto.warrior.WarriorDto;
import api.game.map.Player;

import java.util.Set;
import java.util.stream.Collectors;

public class PlayerFullDto {
  private String userName;
  private int manna;
  private boolean artifactWasDroppedOrTakenAtThisRound;
  private boolean readyToPlay;
  private Set<WarriorDto> warriors;
  private Set<ArtifactDto> artifacts;
  private Set<String> spellsUsedAtThisTurn;

  public String getUserName() {
    return userName;
  }

  public PlayerFullDto setUserName(String userName) {
    this.userName = userName;
    return this;
  }

  public int getManna() {
    return manna;
  }

  public PlayerFullDto setManna(int manna) {
    this.manna = manna;
    return this;
  }

  public boolean isArtifactWasDroppedOrTakenAtThisRound() {
    return artifactWasDroppedOrTakenAtThisRound;
  }

  public PlayerFullDto setArtifactWasDroppedOrTakenAtThisRound(boolean artifactWasDroppedOrTakenAtThisRound) {
    this.artifactWasDroppedOrTakenAtThisRound = artifactWasDroppedOrTakenAtThisRound;
    return this;
  }

  public boolean isReadyToPlay() {
    return readyToPlay;
  }

  public PlayerFullDto setReadyToPlay(boolean readyToPlay) {
    this.readyToPlay = readyToPlay;
    return this;
  }

  public Set<WarriorDto> getWarriors() {
    return warriors;
  }

  public PlayerFullDto setWarriors(Set<WarriorDto> warriors) {
    this.warriors = warriors;
    return this;
  }

  public Set<ArtifactDto> getArtifacts() {
    return artifacts;
  }

  public PlayerFullDto setArtifacts(Set<ArtifactDto> artifacts) {
    this.artifacts = artifacts;
    return this;
  }

  public Set<String> getSpellsUsedAtThisTurn() {
    return spellsUsedAtThisTurn;
  }

  public PlayerFullDto setSpellsUsedAtThisTurn(Set<String> spellsUsedAtThisTurn) {
    this.spellsUsedAtThisTurn = spellsUsedAtThisTurn;
    return this;
  }

  public static PlayerFullDto fromEntity(Player player) {
    return new PlayerFullDto()
            .setUserName(player.getId())
            .setManna(player.getManna())
            .setArtifactWasDroppedOrTakenAtThisRound(player.isArtifactWasDroppedOrTakenAtThisRound())
            .setReadyToPlay(player.isReadyToPlay())
            .setWarriors(player.getWarriors().stream()
                    .map(warrior -> WarriorDto.fromEntity(warrior))
                    .collect(Collectors.toSet()))
            .setArtifacts(player.getArtifacts().getResult().stream()
                    .map(playerArtifact -> ArtifactDto.fromEntity(playerArtifact))
                    .collect(Collectors.toSet()));
  }
}
