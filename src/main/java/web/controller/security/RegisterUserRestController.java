package web.controller.security;

import api.core.Result;
import api.core.database.service.UserService;
import core.database.entity.security.RegisterUserRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;
import web.controller.base.ResultResponse;

import static org.springframework.web.bind.annotation.RequestMethod.POST;

/**
 * Рест контроллер для регистрации новых пользователей
 */
@RestController
@RequestMapping({"/security"})
public class RegisterUserRestController {
  public static final String REGISTER_USER_METHOD = "registerUser";

  @Autowired
  UserService userService;

  @RequestMapping(method = POST, path = {"/" + REGISTER_USER_METHOD}, produces = "application/json; charset=utf-8")
  @ResponseBody
  public String registerUser(
          @RequestParam(value = "username") String userName
          , @RequestParam(value = "password") String password
          , @RequestParam(value = "retryPassword") String retryPassword
          , @RequestParam(value = "e-mail") String eMail) {
    Result<RegisterUserRequest> registerResult = userService.registerUser(userName, password, retryPassword, eMail);
    return registerResult.isFail()
            ? ResultResponse.failedAsJson(REGISTER_USER_METHOD, registerResult.getError())
            : ResultResponse.succeedAsJson(REGISTER_USER_METHOD, registerResult.getResult());
  }
}