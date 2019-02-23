package core.entity.magic;

import api.enums.OwnerTypeEnum;
import api.game.map.Player;
import core.entity.magic.base.AbstractSpellImpl;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;

/**
 * Заклинание молнии
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class SpellLighting extends AbstractSpellImpl<Player> {
  @PostConstruct
  public void init(){

  }

  public SpellLighting(Player owner){
    super(owner, OwnerTypeEnum.PLAYER, "SpellLgt_", "Молния", "Наносит уром молнией воину");
  }
}
