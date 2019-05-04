package web.controller.game.structures;

import api.entity.graphics.GraphicsInfo;
import api.entity.weapon.Weapon;

import java.util.Collection;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Класс-обертка для сериализации в JSON описания вооружения и предметов
 */
public class WeaponJsonWrapper {
  private String title;
  private String description;
  private boolean hasRangeAttack;
  private int minRangeDamage;
  private int maxRangeDamage;
  private int maxRangeDistance;
  private int minRangeDistance;
  private int chargesCount;

  private boolean hasMeleeAttack;
  private int minMeleeDamage;
  private int maxMeleeDamage;
  private int maxMeleeRange;
  private int requiredHandles;

  private int attackCost;

  private int baseCost;

  private String weaponClass;
  private String armor;

  private GraphicsInfo graphicsInfo;

  private List<AbilityJsonWrapper> abilities;

  //===============================================================================
  //===============================================================================

  /**
   * Название
   * @return
   */
  public String getTitle() {
    return title;
  }

  public WeaponJsonWrapper setTitle(String title) {
    this.title = title;
    return this;
  }
  //===============================================================================

  /**
   * Описание
   * @return
   */
  public String getDescription() {
    return description;
  }

  public WeaponJsonWrapper setDescription(String description) {
    this.description = description;
    return this;
  }
  //===============================================================================


  /**
   * Способность дистанционной атаки
   * @return
   */
  public boolean isHasRangeAttack() {
    return hasRangeAttack;
  }

  public WeaponJsonWrapper setHasRangeAttack(boolean hasRangeAttack) {
    this.hasRangeAttack = hasRangeAttack;
    return this;
  }
  //===============================================================================

  /**
   * Минимальное дистанционное поражение
   * @return
   */
  public int getMinRangeDamage() {
    return minRangeDamage;
  }

  public WeaponJsonWrapper setMinRangeDamage(int minRangeDamage) {
    this.minRangeDamage = minRangeDamage;
    return this;
  }
  //===============================================================================

  /**
   * максимальное дистанционное поражение
   * @return
   */
  public int getMaxRangeDamage() {
    return maxRangeDamage;
  }

  public WeaponJsonWrapper setMaxRangeDamage(int maxRangeDamage) {
    this.maxRangeDamage = maxRangeDamage;
    return this;
  }
  //===============================================================================

  /**
   * максимальная дальность выстрела
   * @return
   */
  public int getMaxRangeDistance() {
    return maxRangeDistance;
  }

  public WeaponJsonWrapper setMaxRangeDistance(int maxRangeDistance) {
    this.maxRangeDistance = maxRangeDistance;
    return this;
  }
  //===============================================================================

  /**
   * Минимальная дальность для выстрела
   * @return
   */
  public int getMinRangeDistance() {
    return minRangeDistance;
  }

  public WeaponJsonWrapper setMinRangeDistance(int minRangeDistance) {
    this.minRangeDistance = minRangeDistance;
    return this;
  }
  //===============================================================================

  /**
   * Кол-во зарядов
   * @return
   */
  public int getChargesCount() {
    return chargesCount;
  }

  public WeaponJsonWrapper setChargesCount(int chargesCount) {
    this.chargesCount = chargesCount;
    return this;
  }
  //===============================================================================

  /**
   * Спосоность наносить атаку ближнего боя
   * @return
   */
  public boolean isHasMeleeAttack() {
    return hasMeleeAttack;
  }

  public WeaponJsonWrapper setHasMeleeAttack(boolean hasMeleeAttack) {
    this.hasMeleeAttack = hasMeleeAttack;
    return this;
  }
  //===============================================================================

  /**
   * минимальный урон ближней атаки
   * @return
   */
  public int getMinMeleeDamage() {
    return minMeleeDamage;
  }

  public WeaponJsonWrapper setMinMeleeDamage(int minMeleeDamage) {
    this.minMeleeDamage = minMeleeDamage;
    return this;
  }
  //===============================================================================

  /**
   * максимальный урон ближней атаки
   * @return
   */
  public int getMaxMeleeDamage() {
    return maxMeleeDamage;
  }

  public WeaponJsonWrapper setMaxMeleeDamage(int maxMeleeDamage) {
    this.maxMeleeDamage = maxMeleeDamage;
    return this;
  }
  //===============================================================================

  /**
   * максимальная дальность ближней атаки
   * @return
   */
  public int getMaxMeleeRange() {
    return maxMeleeRange;
  }

  public WeaponJsonWrapper setMaxMeleeRange(int maxMeleeRange) {
    this.maxMeleeRange = maxMeleeRange;
    return this;
  }
  //===============================================================================

  /**
   * Кол-во рук для использования оружия
   * @return
   */
  public int getRequiredHandles() {
    return requiredHandles;
  }

  public WeaponJsonWrapper setRequiredHandles(int requiredHandles) {
    this.requiredHandles = requiredHandles;
    return this;
  }
  //===============================================================================

  /**
   * Цена атаки оружием в очках действия
   * @return
   */
  public int getAttackCost() {
    return attackCost;
  }

  public WeaponJsonWrapper setAttackCost(int attackCost) {
    this.attackCost = attackCost;
    return this;
  }
  //===============================================================================

  /**
   * Базовая цена оружия (золото)
   * @return
   */
  public int getBaseCost() {
    return baseCost;
  }

  public WeaponJsonWrapper setBaseCost(int baseCost) {
    this.baseCost = baseCost;
    return this;
  }
  //===============================================================================

  /**
   * Тип предмета.
   * @return
   */
  public String getWeaponClass() {
    return weaponClass;
  }

  public WeaponJsonWrapper setWeaponClass(String weaponClass) {
    this.weaponClass = weaponClass;
    return this;
  }
  //===============================================================================

  /**
   * клвсс брони для щита
   * @return
   */
  public String getArmor() {
    return armor;
  }

  public WeaponJsonWrapper setArmor(String armor) {
    this.armor = armor;
    return this;
  }
  //===============================================================================

  /**
   * Способности предмета
   * @return
   */
  public List<AbilityJsonWrapper> getAbilities() {
    return abilities;
  }

  public WeaponJsonWrapper setAbilities(List<AbilityJsonWrapper> abilities) {
    this.abilities = abilities;
    return this;
  }
  //===============================================================================

  /**
   * Информация о графике и моделях
   * @return
   */
  public GraphicsInfo getGraphicsInfo() {
    return graphicsInfo;
  }

  public WeaponJsonWrapper setGraphicsInfo(GraphicsInfo graphicsInfo) {
    this.graphicsInfo = graphicsInfo;
    return this;
  }
  //===============================================================================
  //===============================================================================

  public static WeaponJsonWrapper fromEntity(Weapon weapon){
    return new WeaponJsonWrapper()
            .setTitle(weapon.getTitle())
            .setDescription(weapon.getDescription())
            .setWeaponClass(weapon.getWeaponClass().getTitle())
            .setRequiredHandles(weapon.getNeededHandsCountToTakeWeapon())
            .setHasRangeAttack(weapon.isCanDealRangedDamage())
            .setMinRangeDamage(weapon.getRangedMinDamage())
            .setMaxRangeDamage(weapon.getRangedMaxDamage())
            .setMinRangeDistance(weapon.getRangedAttackMinRange())
            .setMaxRangeDistance(weapon.getRangedAttackMaxRange())
            .setHasMeleeAttack(weapon.isCanDealMelleDamage())
            .setMinMeleeDamage(weapon.getMeleeMinDamage())
            .setMaxMeleeDamage(weapon.getMeleeMaxDamage())
            .setMaxMeleeRange(weapon.getMeleeAttackRange())
            .setArmor(weapon.getArmorClass() == null ? "" : weapon.getArmorClass().getTitle())
            .setAbilities(AbilityJsonWrapper.listFromEntities(weapon.getAbilities()))
            .setGraphicsInfo(weapon.getGraphicsInfo());
  }
  //===============================================================================

  public static List<WeaponJsonWrapper> listFromEntities(Collection<Weapon> weapons){
    return weapons.stream()
            .map(ability -> WeaponJsonWrapper.fromEntity(ability))
            .collect(Collectors.toList());
  }
  //===============================================================================
}
