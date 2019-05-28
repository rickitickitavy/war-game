package api.dto.core;

import api.core.Context;

import java.util.Set;
import java.util.stream.Collectors;

/**
 * Полная информация по игровому контексту
 */
public class ContextFullDto extends ContextDto {

  private Set<PlayerFullDto> players;

  public Set<PlayerFullDto> getPlayers() {
    return players;
  }

  public ContextFullDto setPlayers(Set<PlayerFullDto> players) {
    this.players = players;
    return this;
  }

  public static ContextFullDto fromEntity(Context context) {
    return ((ContextFullDto) (new ContextFullDto()
            .setContextId(context.getContextId())
            .setGameName(context.getGameName())
            .setOwnedByUser(context.getContextCreator().getId())
            .setGameRan(context.isGameRan())
            .setTechnical(context.isTechnical())))
            .setPlayers(context.getLevelMap().getPlayers().stream()
                    .map(player -> PlayerFullDto.fromEntity(player))
                    .collect(Collectors.toSet()));
  }
}
