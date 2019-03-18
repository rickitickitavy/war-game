package web.controller.game;

import api.game.wraper.GameWrapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import web.controller.base.AbstractRestService;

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
   * Настройка воинов и армии
   * @return
   */
  @RequestMapping(method=GET, path = {"/config"})
  @ResponseBody
  public String createTechnicalContext() {

    return "index";
  }

  //@RequestParam(value="name", required=false, defaultValue="World") String name

}
