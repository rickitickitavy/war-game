package tests.test.weapons;

import api.enums.WeaponClassEnum;
import api.game.ability.Ability;
import core.entity.ability.fire.AbilityFireArrowForWeapon;
import core.entity.ability.healing.AbilityWarriorsHealthRejuvenationForWeapon;
import core.entity.ability.poison.AbilityPoisonArrowForWeapon;
import core.entity.weapon.AbstractWeaponImpl;
import org.springframework.beans.factory.BeanFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import java.util.UUID;

/**
 * ДЛЯ ЬЕСТОВ
 * Лук с ядовитыми стрелами, отравляющими на несколько ходов
 */
@Component
@Scope(value = ConfigurableBeanFactory.SCOPE_PROTOTYPE)
public class TestFixedBowOfPoison extends AbstractWeaponImpl {

  public static final String CLASS_NAME = "Простой фиксированный лук с ядом";
  public static final String SECOND_WEAPON_NAME = "Острие простого фиксированного ядовитого лука";
  private final String OUID = "WepFixPoisBow_" + UUID.randomUUID().toString();

  @Autowired
  BeanFactory beanFactory;

  @PostConstruct
  private void initAbilities(){
    Ability poisonArrowAbility = beanFactory.getBean(AbilityPoisonArrowForWeapon.class, this, 3, 10, 200, -1, -1);
    this.abilities.put(AbilityPoisonArrowForWeapon.UNIT_NAME, poisonArrowAbility);
  }

  public TestFixedBowOfPoison() {
    super();
    this.id = OUID;
    this.title = CLASS_NAME;
    this.description = "Простой фиксированный лук с ядом. Двуручное оружие. При ближнем бое работает как кинжал";
    this.meleeMinDamage = 600;
    this.meleeMaxDamage = 600;
    this.rangedMinDamage = 900;
    this.rangedMaxDamage = 900;
    this.meleeAttackCost = 100;
    this.rangedAttackCost = 120;
    this.unrejectable = false;
    this.useCountPerRound = -1;
    this.totalRangedUseCount = -1;
    this.dealsRangedDamage = true;
    this.dealsMeleeDamage = true;
    this.minRangedAttackRange = 2;
    this.maxRangedAttackRange = 50;
    this.meleeAttackRange = 2;
    this.fadeRangeStart = 49;
    this.fadeDamagePercentPerLength = 0;
    this.neededHandsCountToTakeWeapon = 2;
    this.secondWeaponName = SECOND_WEAPON_NAME;
  }

  @Override
  public WeaponClassEnum getWeaponClass() {
    return WeaponClassEnum.RANGED;
  }


}
