package api.dto.core;

import api.core.Context;

public class ContextDto {
  private String contextId;
  private String ownedByUser;
  private boolean gameRan;
  private boolean technical;
  private String gameName;


  public String getContextId() {
    return contextId;
  }

  public ContextDto setContextId(String contextId) {
    this.contextId = contextId;
    return this;
  }

  public String getOwnedByUser() {
    return ownedByUser;
  }

  public ContextDto setOwnedByUser(String ownedByUser) {
    this.ownedByUser = ownedByUser;
    return this;
  }

  public boolean isGameRan() {
    return gameRan;
  }

  public ContextDto setGameRan(boolean gameRan) {
    this.gameRan = gameRan;
    return this;
  }

  public boolean isTechnical() {
    return technical;
  }

  public ContextDto setTechnical(boolean technical) {
    this.technical = technical;
    return this;
  }

  public String getGameName() {
    return gameName;
  }

  public ContextDto setGameName(String gameName) {
    this.gameName = gameName;
    return this;
  }

  public static ContextDto fromEntity(Context context){
    return new ContextDto()
            .setContextId(context.getContextId())
            .setGameName(context.getGameName())
            .setOwnedByUser(context.getContextCreator().getId())
            .setGameRan(context.isGameRan())
            .setTechnical(context.isTechnical());
  }
}
