package abstracts;

import api.core.Context;
import api.core.Result;
import api.entity.warrior.Warrior;
import api.game.map.Player;
import api.game.map.metadata.GameRules;
import api.game.wraper.GameWrapper;
import api.geo.Coords;
import core.entity.map.GameRulesImpl;
import org.assertj.core.util.Arrays;
import tests.core.entity.warrior.TestSkeleton;
import tests.core.entity.warrior.TestViking;
import tests.core.entity.warrior.TestVityaz;

/**
 * Класс авторизци двух пользователей, загрузка карты, создание по 2 невооруженных воина
 */
public abstract class AbstractMapTest extends AbstractRegistratorTest {

  protected String player1;
  protected String player2;
  protected String gameContext;
  protected String warrior1p1;
  protected String warrior2p1;
  protected String warrior1p2;
  protected String warrior2p2;

  public void initMap(GameWrapper gameWrapper, String player1Name, String player2Name, String... warriorClasses) {

    if (Arrays.isNullOrEmpty(warriorClasses) || warriorClasses.length < 4) {
      warriorClasses = new String[]{TestVityaz.classInfo.getName()
              , TestViking.classInfo.getName()
              , TestSkeleton.classInfo.getName()
              , TestSkeleton.classInfo.getName()};
    }

    super.initMap(gameWrapper);

    Result<Player> playerResult = gameWrapper.login(player1Name, 0L);
    assertSuccess(playerResult);
    player1 = playerResult.getResult().getId();

    playerResult = gameWrapper.login(player2Name, 0L);
    assertSuccess(playerResult);
    player2 = playerResult.getResult().getId();

    GameRules rules = new GameRulesImpl(2, 2, 1, 50, 200, 2, 600, 30);
    Result<Context> contextResult = gameWrapper.createGame(player1, rules, "testMap.xml", "test-game2", false);
    assertSuccess(contextResult);
    gameContext = contextResult.getResult().getContextId();

    playerResult = gameWrapper.connectToGame(player2, gameContext);
    assertSuccess(playerResult);

    Result<Warrior> warriorResult = gameWrapper.createWarrior(gameContext, player1, warriorClasses[0]
            , new Coords(200, 400));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Гоша 1");
    warrior1p1 = warriorResult.getResult().getId();

    warriorResult = gameWrapper.createWarrior(gameContext, player1, warriorClasses[1]
            , new Coords(800, 400));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Гоша 2");
    warrior2p1 = warriorResult.getResult().getId();

    warriorResult = gameWrapper.createWarrior(gameContext, player2, warriorClasses[2]
            , new Coords(200, 600));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Кеша 1");
    warrior1p2 = warriorResult.getResult().getId();

    warriorResult = gameWrapper.createWarrior(gameContext, player2, warriorClasses[3]
            , new Coords(800, 600));
    assertSuccess(warriorResult);
    warriorResult.getResult().setTitle("Кеша 2");
    warrior2p2 = warriorResult.getResult().getId();

    assertSuccess(warriorResult);
  }
}
