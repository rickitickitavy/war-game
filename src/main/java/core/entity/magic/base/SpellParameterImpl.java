package core.entity.magic.base;

import api.entity.magic.SpellParameter;
import api.entity.warrior.Warrior;
import api.enums.SpellParameterEnum;
import api.game.map.Player;
import api.geo.Coords;
import core.system.error.GameErrors;
import javafx.util.Pair;

/**
 * Реализация параметра заклинания
 */
public class SpellParameterImpl implements SpellParameter {

  private static final String ERROR_START_MESSAGE =  "Параметр имеет тип ";
  private String name;
  private SpellParameterEnum parameterType;
  private Integer intValue = null;
  private Warrior warriorValue = null;
  private Player playerValue = null;
  private Coords coordsValue;
  private Pair<Integer, Integer> integerLimitations = null;
  private Pair<Coords, Integer> coordsLimitations = null;

  @Override
  public String getName() {
    return name;
  }
  //===================================================================================

  @Override
  public SpellParameterEnum getType() {
    return parameterType;
  }
  //===================================================================================

  @Override
  public Pair<Integer, Integer> getIntegerLimitations() {
    return new Pair<>(integerLimitations.getKey(), integerLimitations.getValue());
  }
  //===================================================================================

  @Override
  public Pair<Coords, Integer> getCoordsLimitations() {
    return new Pair<>(new Coords(coordsLimitations.getKey()), coordsLimitations.getValue());
  }
  //===================================================================================

  @Override
  public SpellParameter setIntegerValue(Integer value) {
    if (parameterType.equals(SpellParameterEnum.INTEGER)){
      // "Недопустимое значение параметра %s (%s). %s
      throw GameErrors.SYSTEM_BAD_PARAMETER.getError(name, String.valueOf(value)
              , ERROR_START_MESSAGE + parameterType.getTitle());
    }
    this.intValue = value;
    return this;
  }
  //===================================================================================

  @Override
  public Integer getIntegerValue() {
    return intValue;
  }
  //===================================================================================

  @Override
  public SpellParameter setWarriorValue(Warrior warrior) {
    if (parameterType.equals(SpellParameterEnum.ALLIED_WARRIOR)
            || parameterType.equals(SpellParameterEnum.ENEMY_WARRIOR)) {
      // "Недопустимое значение параметра %s (%s). %s
      throw GameErrors.SYSTEM_BAD_PARAMETER.getError(name
              , warrior.getWarriorBaseClass().getTitle() + " " + warrior.getTitle()
              , ERROR_START_MESSAGE + parameterType.getTitle());
    }
    this.warriorValue = warrior;
    return this;
  }
  //===================================================================================

  @Override
  public Warrior getWarriorValue() {
    return warriorValue;
  }
  //===================================================================================

  @Override
  public SpellParameter setPlayerValue(Player player) {
    if (parameterType.equals(SpellParameterEnum.PLAYER)){
      // "Недопустимое значение параметра %s (%s). %s
      throw GameErrors.SYSTEM_BAD_PARAMETER.getError(name, player.getId(), ERROR_START_MESSAGE + parameterType.getTitle());
    }
    this.playerValue = player;
    return this;
  }
  //===================================================================================

  @Override
  public Player getPlayerValue() {
    return playerValue;
  }
  //===================================================================================

  @Override
  public Coords getCoordsValue() {
    return coordsValue;
  }
  //===================================================================================

  @Override
  public SpellParameter setCoordsValue(Coords coords) {
    if (parameterType.equals(SpellParameterEnum.INTEGER)){
      // "Недопустимое значение параметра %s (%s). %s
      throw GameErrors.SYSTEM_BAD_PARAMETER.getError(name, coords.toString()
              , ERROR_START_MESSAGE + parameterType.getTitle());
    }
    this.coordsValue = coords;
    return this;
  }
  //===================================================================================

  private SpellParameterImpl(String name, SpellParameterEnum parameterType) {
    this.name = name;
    this.parameterType = parameterType;
  }
  //===================================================================================

  private SpellParameter setIntegerLimitations(Pair<Integer, Integer> integerLimitations){
    this.integerLimitations = new Pair<>(integerLimitations.getKey(), integerLimitations.getValue());
    return this;
  }
  //===================================================================================

  private SpellParameter setCoordsLimitations(Pair<Coords, Integer> coordsLimitations){
    this.coordsLimitations = new Pair<>(coordsLimitations.getKey(), coordsLimitations.getValue());
    return this;
  }
  //===================================================================================

  public static SpellParameter spellParameter(String name
          , SpellParameterEnum parameterType
          , int defaultIntegerValue
          , Pair<Integer, Integer> integerLimitations) {
    return new SpellParameterImpl(name, parameterType)
            .setIntegerLimitations(integerLimitations)
            .setIntegerValue(defaultIntegerValue);
  }
  //===================================================================================

  public static SpellParameter spellParameter(String name
          , SpellParameterEnum parameterType
          , Pair<Coords, Integer> coordsLimitations) {
    return new SpellParameterImpl(name, parameterType)
            .setCoordsLimitations(coordsLimitations);
  }
  //===================================================================================

  @Override
  public SpellParameter clone(){
    SpellParameterImpl clon = new SpellParameterImpl(name, parameterType);
    clon.intValue = this.intValue;
    clon.warriorValue = this.warriorValue;
    clon.playerValue = this.playerValue;

    clon.integerLimitations = new Pair<>(this.integerLimitations.getKey(), this.integerLimitations.getValue());
    clon.coordsLimitations = new Pair<>(new Coords(this.coordsLimitations.getKey()),this.coordsLimitations.getValue());

    return clon;
  }
  //===================================================================================

  @Override
  public Object getValue() {
    switch (parameterType){
      case PLAYER:
        return playerValue;
      case INTEGER:
        return intValue;
      case MAP_POINT:
        return coordsValue;
      case ENEMY_WARRIOR:
      case ALLIED_WARRIOR:
        return warriorValue;
    }
    return null;
  }
  //===================================================================================


}
