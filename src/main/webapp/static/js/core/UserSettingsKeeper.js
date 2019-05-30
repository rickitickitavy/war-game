/**
 * Хранит любые настройки, индивидуальные для пользователя
 * @constructor
 */
GAME.UserSettingsKeeper = function(){

    GAME.userSettingsKeeper = this;

    // насройки арены
    this.arena = {
        // настройки чата арены
        chat: {
            // время жизни сообщений на экране. секунд
            messageLiveTimeSec: 10,
        }
    };

    this.army = {
        chat : {

        }
    }
};

GAME.UserSettingsKeeper.prototype = {
    constructor: GAME.UserSettingsKeeper,

    load: function(){

    },
};