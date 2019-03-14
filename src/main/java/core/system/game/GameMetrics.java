package core.system.game;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * Параметры игры, загруженные из файланастроек
 */
@Component
public class GameMetrics {
  @Value("${core.game.metrics.unitSizeInPix:30}")
  private int unitSizeInPix;


  /**
   * Размер юнита в пикселях карты
   * @return
   */
  public int getUnitSizeInPix() {
    return unitSizeInPix;
  }
}
