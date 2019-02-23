package core.entity.magic;

import api.core.Owner;
import api.core.Result;
import api.entity.magic.Spell;
import api.entity.magic.SpellParameter;
import api.entity.warrior.Warrior;
import api.enums.OwnerTypeEnum;
import api.game.ability.Ability;
import api.game.map.Player;
import core.entity.abstracts.AbstractOwnerImpl;
import org.springframework.util.StringUtils;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Базовый класс заклинания. Все заклинания наследуются от него
 */
public abstract class AbstractSpellImpl<S extends Owner> extends AbstractOwnerImpl<S> implements Spell{
  protected int spellCost;
  protected final Map<Integer, SpellParameter> requiredParams = new ConcurrentHashMap<>(10);
  protected OwnerTypeEnum ownerType;

  // Способности заклнания
  protected final List<Ability> abilities = new ArrayList();

  public AbstractSpellImpl(S owner, OwnerTypeEnum spellOwnerType, String idPrefix, String title, String description){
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
    Map<Integer, SpellParameter> params =  new HashMap<>(requiredParams.size());
    for (int key = 1; key <= requiredParams.size(); key++){
      params.put(key, requiredParams.get(key).clone());
    }
    return params;
  }
  //===============================================================

  /**
   * метод должен быть переопределен в наследниках заклинания, которые хотят оперировать более чем одним воином.
   * Метод вызывается если нет ни одного параметра, указывающего цель зклинания: на игрока или воина.
   * @param spellCoordParameter
   * @return
   */
  protected List<Warrior> buildWarriorsListForApplay(SpellParameter spellCoordParameter){
    return Collections.EMPTY_LIST;
  };
  //===============================================================

  @Override
  public Result<Spell> cast(Map<Integer, SpellParameter> parameters) {
    Result<Spell> result = null;
    Warrior targetWarrior = null;
    Player targetPlayer = null;
    // проверка правильости заполнения параметров
    parameters.values().stream()
            .forEach(spellParameter -> {

            });

    // формирование объекта результата воздействия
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
