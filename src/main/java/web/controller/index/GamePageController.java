package web.controller.index;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Map;

@Controller
@RequestMapping({"/"})
public class GamePageController {

  @RequestMapping({"/game",  "/game/army"})
  public String home(Map<String, Object> model) {
    model.put("message", SecurityContextHolder.getContext().getAuthentication().getCredentials());
    return "game";
  }

}