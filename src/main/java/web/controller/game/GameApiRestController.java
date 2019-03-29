package web.controller.game;

import api.core.Context;
import api.core.Result;
import api.game.wraper.GameWrapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import web.controller.base.AbstractRestService;
import web.controller.base.ResultResponse;

import static org.springframework.web.bind.annotation.RequestMethod.GET;

/**
 * Основной рест-сервер
 */
@RestController
@RequestMapping({"game/api"})
public class GameApiRestController extends AbstractRestService {
  public static final String CREATE_TECHNICAL_CONTEXT_METHOD = "createTechnicalContext";
  public static final String GET_PLAYER_HEROES_METHOD = "getPlayerHeroes";
  public static final String GET_BASE_WARRIOR_CLASSES_METHOD = "getBaseWarriorClasses";
  public static final String GET_WEAPON_CLASSES_METHOD = "getWeaponClasses";
  public static final String GET_PLAYER_SPELL_METHOD = "getPlayerSpells";
  public static final String GET_PLAYER_ARTIFACTS_METHOD = "getPlayerArtifacts";
  public static final String GET_WARRIOR_ARTIFACTS_METHOD = "getWarriorArtifacts";

  @Autowired
  GameWrapper gameWrapper;

  /**
   * Создание технического контекста
   *
   * @return
   */
  @RequestMapping(method = GET, path = {"/" + CREATE_TECHNICAL_CONTEXT_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String createTechnicalContext() {
    Result<Context> contextResult = getLoggedinUserName()
            .map(userName -> gameWrapper.createTechnicalContext(userName));
    return contextResult.isFail()
            ? ResultResponse.failedAsJson(CREATE_TECHNICAL_CONTEXT_METHOD, contextResult.getError())
            : ResultResponse.succeedAsJson(CREATE_TECHNICAL_CONTEXT_METHOD, contextResult.getResult().getContextId());
  }
  //===================================================================================

  /**
   * Получить список сохраненных воинов
   *
   * @return
   */
  @RequestMapping(method = GET, path = {"/" + GET_PLAYER_HEROES_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getWarriorsList(@RequestParam(value = "contextId") String contextId) {
    Result<String> warriorsListResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getPayerHeroesAsJson(contextId, userName));
    return warriorsListResult.isFail()
            ? ResultResponse.failedAsJson(GET_PLAYER_HEROES_METHOD, warriorsListResult.getError())
            : ResultResponse.succeedAsJson(GET_PLAYER_HEROES_METHOD, warriorsListResult.getResult());
  }
  //===================================================================================

  /**
   * Получить список базовых классов воинов
   *
   * @return
   */
  @RequestMapping(method = GET, path = {"/" + GET_BASE_WARRIOR_CLASSES_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getBaseWarriorClasses(@RequestParam(value = "contextId") String contextId) {
    Result<String> warriorClassesResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getWarriorBaseClassesAsJson(contextId));
    return warriorClassesResult.isFail()
            ? ResultResponse.failedAsJson(GET_BASE_WARRIOR_CLASSES_METHOD, warriorClassesResult.getError())
            : ResultResponse.succeedAsJson(GET_BASE_WARRIOR_CLASSES_METHOD, warriorClassesResult.getResult());
  }
  //===================================================================================

  @RequestMapping(method = GET, path = {"/" + GET_WEAPON_CLASSES_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getWeaponClasses(@RequestParam(value = "contextId") String contextId) {
    Result<String> weaponsResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getWeaponClassesAsJson(contextId));
    return weaponsResult.isFail()
            ? ResultResponse.failedAsJson(GET_WEAPON_CLASSES_METHOD, weaponsResult.getError())
            : ResultResponse.succeedAsJson(GET_WEAPON_CLASSES_METHOD, weaponsResult.getResult());
  }
  //===================================================================================

  @RequestMapping(method = GET, path = {"/" + GET_PLAYER_SPELL_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getPlayerSpells(@RequestParam(value = "contextId") String contextId) {
    Result<String> playerSpellsResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getPlayerSpellsAsJson(contextId));
    return playerSpellsResult.isFail()
            ? ResultResponse.failedAsJson(GET_PLAYER_SPELL_METHOD, playerSpellsResult.getError())
            : ResultResponse.succeedAsJson(GET_PLAYER_SPELL_METHOD, playerSpellsResult.getResult());
  }
  //===================================================================================

  @RequestMapping(method = GET, path = {"/" + GET_PLAYER_ARTIFACTS_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getPlayerArtifacts(@RequestParam(value = "contextId") String contextId) {
    Result<String> playerArtifactsResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getPlayerArtifactsAsJson(contextId));
    return playerArtifactsResult.isFail()
            ? ResultResponse.failedAsJson(GET_PLAYER_ARTIFACTS_METHOD, playerArtifactsResult.getError())
            : ResultResponse.succeedAsJson(GET_PLAYER_ARTIFACTS_METHOD, playerArtifactsResult.getResult());
  }
  //===================================================================================

  @RequestMapping(method = GET, path = {"/" + GET_WARRIOR_ARTIFACTS_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getWarriorArtifacts(@RequestParam(value = "contextId") String contextId) {
    Result<String> warriorArtifactsResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getWarriorArtifactsAsJson(contextId));
    return warriorArtifactsResult.isFail()
            ? ResultResponse.failedAsJson(GET_WARRIOR_ARTIFACTS_METHOD, warriorArtifactsResult.getError())
            : ResultResponse.succeedAsJson(GET_WARRIOR_ARTIFACTS_METHOD, warriorArtifactsResult.getResult());
  }
  //===================================================================================



  //@RequestParam(value="name", required=false, defaultValue="World") String name

}
