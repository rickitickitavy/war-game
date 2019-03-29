package web.controller.security;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import static org.springframework.web.bind.annotation.RequestMethod.POST;

/**
 * Рест контроллер для регистрации новых пользователей
 */
@RestController
@RequestMapping({"/security"})
public class RegisterUserRestController {
  public static final String REGISTER_USER_METHOD = "registerUser";



  @RequestMapping(method = POST, path = {"/" + REGISTER_USER_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String getWarriorsList(
          @RequestParam(value = "username") String userName
          , @RequestParam(value = "password") String password
          , @RequestParam(value = "retryPassword") String retryPassword
          , @RequestParam(value = "e-mail") String eMail) {
    return null;
  }
}