package core.entity.magic.base;

import api.entity.magic.Spell;
import api.entity.magic.SpellInfo;

/**
 * Класс информации о заклинании
 */
public class SpellInfoImpl implements SpellInfo{
  private final String name;
  private final String description;
  private final int mannaCost;
  private final int actionPointsCost;
  private final Class <? extends Spell> spellClass;

  public SpellInfoImpl(String name, String description, int actionPointsCost, int mannaCost, Class<? extends Spell> spellClass){
    this.name = name;
    this.description = description;
    this.actionPointsCost = actionPointsCost;
    this.mannaCost= mannaCost;
    this.spellClass = spellClass;
  }

  @Override
  public String getName() {
    return name;
  }

  @Override
  public String getDescription() {
    return description;
  }

  @Override
  public int getMannaCost() {
    return mannaCost;
  }

  @Override
  public int getActionPointsCost() {
    return actionPointsCost;
  }

  @Override
  public Class<? extends Spell> getSpellClass() {
    return spellClass;
  }
}
