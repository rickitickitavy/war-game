package web.controller.game.structures;

/**
 * Класс для сериализации ответа на запрос списка воинов, созданных и сохраненных игроком
 * Передавать нужно лист этих классов
 */
public class PlayerSWarrior {
  private String title;
  private String baseClassName;
  private int expirience;
  private int deathCount;

  /**
   * Название воина
   * @return
   */
  public String getTitle() {
    return title;
  }

  public PlayerSWarrior setTitle(String title) {
    this.title = title;
    return this;
  }

  /**
   * Название базового класса воина
   * @return
   */
  public String getBaseClassName() {
    return baseClassName;
  }

  public PlayerSWarrior setBaseClassName(String baseClassName) {
    this.baseClassName = baseClassName;
    return this;
  }

  /**
   * Накопленный опыт
   * @return
   */
  public int getExpirience() {
    return expirience;
  }

  public PlayerSWarrior setExpirience(int expirience) {
    this.expirience = expirience;
    return this;
  }

  /**
   * Кол-во смертей
   * @return
   */
  public int getDeathCount() {
    return deathCount;
  }

  public PlayerSWarrior setDeathCount(int deathCount) {
    this.deathCount = deathCount;
    return this;
  }
}
