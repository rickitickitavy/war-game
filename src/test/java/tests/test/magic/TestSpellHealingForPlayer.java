package tests.test.magic;

import api.enums.SignOfInfluenceEnum;
import api.enums.SpellParameterEnum;
import api.game.map.Player;
import core.entity.ability.healing.AbilityLongTimeHealingForSpell;
import core.entity.ability.lighting.AbilityLightingForSpell;
import core.entity.ability.poison.AbilityPoisonArrowForSpell;
import core.entity.magic.base.AbstractSpellImpl;
import core.entity.magic.base.SpellParameterImpl;
import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;

/**
 * Заклинание 2-х ходовового лечения
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class TestSpellHealingForPlayer extends AbstractSpellImpl<Player> {

  public static final String NAME = "Прилив жизни";

  @Autowired
  BeanFactory beanFactory;

  @PostConstruct
  public void init() {
    this.abilities.put(AbilityLongTimeHealingForSpell.UNIT_NAME, beanFactory.getBean(AbilityLongTimeHealingForSpell.class, this, 2, 10, 30));
  }

  public TestSpellHealingForPlayer(Player owner) {
    super(owner, SignOfInfluenceEnum.POSITIVE, "SpellHealing_", NAME, "Лечит в течение 2-х ходов");
    this.requiredParams.put(0, SpellParameterImpl.spellParameter(
            "Выберете своего воина"
            , SpellParameterEnum.ALLIED_WARRIOR
            , null));
  }
}
