package web.controller.index;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Map;

@Controller
public class GamePageController {

  @RequestMapping({"/army"})
  public String army(Map<String, Object> model) {
    return "army";
  }

  @RequestMapping({"/tavern"})
  public String tavern(Map<String, Object> model) {
    return "tavern";
  }

}