package core.entity.magic.base;

import api.core.Owner;
import api.core.Result;
import api.entity.magic.Spell;
import api.entity.magic.SpellParameter;
import api.entity.warrior.Warrior;
import api.enums.OwnerTypeEnum;
import api.game.ability.Ability;
import api.game.map.Player;
import core.entity.abstracts.AbstractOwnerImpl;
import core.system.ResultImpl;
import core.system.error.GameErrors;
import org.springframework.util.StringUtils;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Базовый класс заклинания. Все заклинания наследуются от него
 */
public abstract class AbstractSpellImpl<S extends Owner> extends AbstractOwnerImpl<S> implements Spell {
  protected int spellCost;
  protected final Map<Integer, SpellParameter> requiredParams = new ConcurrentHashMap<>(10);
  protected OwnerTypeEnum ownerType;
  // Способности заклнания
  protected final List<Ability> abilities = new ArrayList();

  public AbstractSpellImpl(S owner, OwnerTypeEnum spellOwnerType, String idPrefix, String title, String description) {
    super(owner, spellOwnerType
            , StringUtils.isEmpty(idPrefix) ? "spell_" : idPrefix
            , title
            , description);
  }
  //===============================================================

  @Override
  public OwnerTypeEnum getAvailableOwnerType() {
    return ownerType;
  }
  //===============================================================

  @Override
  public Map<Integer, SpellParameter> getRequiredParameters() {
    Map<Integer, SpellParameter> params = new HashMap<>(requiredParams.size());
    for (int key = 1; key <= requiredParams.size(); key++) {
      params.put(key, requiredParams.get(key).clone());
    }
    return params;
  }
  //===============================================================

  /**
   * метод должен быть переопределен в наследниках, которые хотят воздействовать более чем однин юнит.
   * Метод вызывается если нет ни одного параметра, указывающего цель воздействия: на игрока или юнит.
   *
   * @param parameters
   * @return
   */
  protected List<Warrior> buildWarriorsListForApplay(Map<Integer, SpellParameter> parameters) {
    return Collections.EMPTY_LIST;
  }
  //===============================================================

  @Override
  public Result<Spell> cast(Map<Integer, SpellParameter> parameters) {
    Result<Spell> result = null;
    Vector<Warrior> targetWarriors = new Vector();
    Vector<Player> targetPlayer = new Vector();
    // проверка правильности заполнения параметров
    Optional<ResultImpl> failedSpellParameter = parameters.values().stream()
            .map(spellParameter -> {
              Object val = spellParameter.getValue();
              // нужно собрать цели воздействия
              if (val!= null){
                switch (spellParameter.getType()){
                  case ENEMY_WARRIOR:
                  case ALLIED_WARRIOR:
                    targetWarriors.add((Warrior)val);
                    break;
                  case PLAYER:
                    targetPlayer.add((Player)val);
                    break;
                }
              }

              // проверим на null
              return val == null
                      ? ResultImpl.fail(GameErrors.SYSTEM_BAD_PARAMETER.getError(spellParameter.getName(), "null", "Параметр не задан"))
                      : ResultImpl.success(spellParameter);
            })
            .filter(checkResult -> checkResult.isFail())
            .findFirst();
    if (failedSpellParameter.isPresent()){
      result = (Result<Spell>)failedSpellParameter.get();
    } else {
      // проверка прйдена
      // если нет цели, то запросим список целей
      if (targetPlayer.isEmpty() && targetWarriors.isEmpty()){
        targetWarriors.addAll(buildWarriorsListForApplay(parameters));
      }
    }

    // формирование объекта результата воздействия. юниты собраны в векторе targetWarriors, игрок - в targetPlayer



    return result;
  }
  //===============================================================
  //===============================================================
  //===============================================================

  @Override
  public int getSpellCost() {
    return spellCost;
  }
}
