package api.entity.magic;

import api.core.Owner;
import api.core.Result;
import api.enums.OwnerTypeEnum;

import java.util.Map;

/**
 * Заклинание, используемое игроком или воином
 */
public interface Spell extends Owner{
  /**
   * Тип владельца для этого заклинания.
   * @return
   */
  OwnerTypeEnum getAvailableOwnerType();

  /**
   * Получить параметры, требуемые заклинанию
   * @return
   */
  Map<Integer, SpellParameter> getRequiredParameters();

  /**
   * Применить заклинание
   * @param parameters - Заполненные параметры, полученные ранее из метода getRequiredParameters
   * @return
   */
  Result<Spell> cast(Map<Integer, SpellParameter> parameters);

  /**
   * Получить стоимость наложения заклинания
   * @return
   */
  int getSpellCost();
}
