package tests.test.magic;

import api.enums.OwnerTypeEnum;
import api.enums.SignOfInfluenceEnum;
import api.enums.SpellParameterEnum;
import api.game.map.Player;
import api.geo.Coords;
import core.entity.ability.lighting.AbilityLightingForSpell;
import core.entity.magic.base.AbstractSpellImpl;
import core.entity.magic.base.SpellParameterImpl;
import javafx.util.Pair;
import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;

/**
 * Тестовое заклинание теста параметров
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class TestSpellCheckParameters extends AbstractSpellImpl<Player> {

  public static final String NAME = "Тест параметров";

  @Autowired
  BeanFactory beanFactory;

  public TestSpellCheckParameters(Player owner) {
    super(owner, SignOfInfluenceEnum.NEGATIVE, "SpellLgt_", "Цепь молний", "Наносит уром многим воинам молнией");
    this.requiredParams.put(0, SpellParameterImpl.spellParameter(
            "Выберете координату"
            , SpellParameterEnum.MAP_POINT
            , null));

    this.requiredParams.put(1, SpellParameterImpl.spellParameter(
            "координату в пайоне центра"
            , SpellParameterEnum.MAP_POINT
            , new Pair<>(new Coords(500,500), 100)));

    this.requiredParams.put(2, SpellParameterImpl.spellParameter(
            "число"
            , SpellParameterEnum.INTEGER
            , 0
            , new Pair(1, 100)));

    this.requiredParams.put(3, SpellParameterImpl.spellParameter(
            "Выберете координату"
            , SpellParameterEnum.ALLIED_WARRIOR
            , new Pair(new Coords(200, 350), 100)));

    this.requiredParams.put(4, SpellParameterImpl.spellParameter(
            "Выберете координату"
            , SpellParameterEnum.ENEMY_WARRIOR
            , new Pair(new Coords(800, 550), 100)));

    this.requiredParams.put(5, SpellParameterImpl.spellParameter(
            "Игрок"
            , SpellParameterEnum.PLAYER
            , null));

  }
}
