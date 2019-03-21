package web.controller.index;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Map;

@Controller
public class GamePageController {

  @RequestMapping({"/army"})
  public String home(Map<String, Object> model) {
    return "army";
  }

}