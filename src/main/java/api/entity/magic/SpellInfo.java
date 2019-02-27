package api.entity.magic;

/**
 *
 */
public interface SpellInfo {
  /**
   * Название
   * @return
   */
  String getName();

  /**
   * Описание
   * @return
   */
  String getDescription();

  /**
   * Очки действия для наложения заклинания (толькодля заклинаний воинов)
   * @return
   */
  int getActionPointsCost();

  /**
   * Очки магии
   * @return
   */
  int getMannaCost();

  /**
   * Класс заклинания
   * @return
   */
  Class<? extends Spell> getSpellClass();
}
