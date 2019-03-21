package web.controller.game;

import api.core.Context;
import api.core.Result;
import api.game.wraper.GameWrapper;
import core.database.entity.warrior.PlayerWarrior;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import web.controller.base.AbstractRestService;
import web.controller.base.ResultResponse;

import java.util.List;

import static org.springframework.web.bind.annotation.RequestMethod.GET;

/**
 * Основной рест-сервер
 */
@RestController
@RequestMapping({"game/api"})
public class GameApiRest extends AbstractRestService {

  @Autowired
  GameWrapper gameWrapper;

  /**
   * Создание технического контекста
   *
   * @return
   */
  @RequestMapping(method = GET, path = {"/createTechnicalContext"}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String createTechnicalContext() {
    Result<Context> contextResult = getLoggedinUserName()
            .map(userName -> gameWrapper.createTechnicalContext(userName));
    return contextResult.isFail()
            ? ResultResponse.failedAsJson(contextResult.getError())
            : ResultResponse.succeedAsJson(contextResult.getResult().getContextId());
  }
  //===================================================================================

  /**
   * Получить список сохраненных воинов
   * @return
   */
  @RequestMapping(method = GET, path = {"/loadPlayerHeroes"}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getWarriorsList(@RequestParam(value="contextId") String contextId) {
    Result<List<PlayerWarrior>> contextResult = getLoggedinUserName()
            .map(userName -> gameWrapper.getPayerHeroes(contextId, userName));
    return contextResult.isFail()
            ? ResultResponse.failedAsJson(contextResult.getError())
            : ResultResponse.succeedAsJson(contextResult.getResult());
  }



  //@RequestParam(value="name", required=false, defaultValue="World") String name

}
