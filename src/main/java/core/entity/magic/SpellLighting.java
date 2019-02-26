package core.entity.magic;

import api.enums.OwnerTypeEnum;
import api.enums.SignOfInfluenceEnum;
import api.enums.SpellParameterEnum;
import api.game.map.Player;
import core.entity.ability.lighting.AbilityLightingForSpell;
import core.entity.magic.base.AbstractSpellImpl;
import core.entity.magic.base.SpellParameterImpl;
import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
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

  public static final String NAME = "Молния";

  @Autowired
  BeanFactory beanFactory;

  @PostConstruct
  public void init() {
    this.abilities.put(AbilityLightingForSpell.UNIT_NAME, beanFactory.getBean(AbilityLightingForSpell.class, this, 10, 800));
  }

  public SpellLighting(Player owner) {
    super(owner, SignOfInfluenceEnum.NEGATIVE, "SpellLgt_", "Молния", "Наносит уром молнией воину");
    this.requiredParams.put(0, SpellParameterImpl.spellParameter(
            "Выберете вражеского воина"
            , SpellParameterEnum.ENEMY_WARRIOR
            , null));
  }
}
