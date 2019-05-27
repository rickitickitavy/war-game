package core.dto.core;

import api.core.Context;

public class ContextDto {
  private String contextId;
  private String ownedByUser;
  private boolean gameRan;
  private boolean technical;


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

  public static ContextDto fromContext(Context context){
    return new ContextDto()
            .setContextId(context.getContextId())
            .setOwnedByUser(context.getContextCreator().getId())
            .setGameRan(context.isGameRan())
            .setTechnical(context.isTechnical());
  }
}
