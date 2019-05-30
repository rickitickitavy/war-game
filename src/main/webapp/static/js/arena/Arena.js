/**
 * Главный класс игровой арены
 * @constructor
 */
GAME.Arena = function (user, privateContextTopic, tavernPublicChatTopic, arenaPublicChatTopic) {
    GAME.arena = this;

    this.user = user;
    this.privateContextTopic = privateContextTopic;
    this.tavernPublicChatTopic = tavernPublicChatTopic;
    this.arenaPublicChatTopic = arenaPublicChatTopic;

    this.contextMetadata = null;

    new GAME.UserSettingsKeeper().load();

    this.chatContainer = document.getElementById("chatFormContainer");
    document.getElementById("messageCell").setAttribute("colspan", 2);
    document.getElementById("userListCell").style.display = "none";
    document.getElementById("inputMessage").style.backgroundColor = "rgba(0,0,0,0)";
    document.getElementById("buttonSendMessage").style.display = "none";
    document.getElementById("sendButtonCell").style.width = "10px";
    // this.chatContainer.style.height = "150px";
};

GAME.Arena.prototype = {
    constructor: GAME.Arena,

    /**
     * Запуск инициализации арены
     */
    start: function () {
        // Подключим rest клиент
        new GAME.ApiRestClient(null, new GAME.HtmlLockScreenCursor(), this.__htmlShowMessage__.bind(this));

        // проверим есть ли контекст
        GAME.apiRestClient.getExistingGameContext(function (result) {
            if (result.result == "null" || !result.result) {
                this.__cantLoadArenaError__("У вас нет активной игры");
            } else {
                // контекст есть.
                const contextMetadata = {context: JSON.parse(result.result)};

                // Проверим не технический ли он
                if (contextMetadata.context.technical) {
                    this.__cantLoadArenaError__("У вас нет активной игры");
                    return;
                }
                //

                this.arenaPublicChatTopic += contextMetadata.context.contextId;
                this.privateContextTopic += contextMetadata.context.contextId;

                // Запросим все данные игры
                GAME.apiRestClient.gameContextUUID = contextMetadata.context.contextId;
                GAME.apiRestClient.getGameFullData(function (result) {
                        this.contextMetadata = {context: JSON.parse(result.result)};
                        this.__initWebSockAndChat_();

                        // Начнем загрузку сцены
                        new GAME.ArenaScene().loadSceneObjects(this.__arenaSceneLoaded__.bind(this)
                            , this.__cantLoadArenaError__.bind(this, "Ошибка запуска арены. Возврат в таверну."));

                    }.bind(this)

                    // что-то пошло не так
                    , function () {
                        window.location = "tavern";
                    }.bind(this));

            }
        }.bind(this));

    },
    //============================================================================================

    /**
     * Метод вызывается после того, как все объекты для работы ысены хагружены и сцена создана
     * @private
     */
    __arenaSceneLoaded__: function () {

    },
    //============================================================================================

    /**
     * Инициализация вебсокетов и формы чата
     * @private
     */
    __initWebSockAndChat_: function () {
        // Подключим webSock
        new GAME.WebSock();

        GAME.webSock.subscribeToTopic(this.privateContextTopic, this.__consumeGameEvent__.bind(this));

        // Подключимся к чатовой форме
        this.chatForm = new GAME.ChatForm(this.arenaPublicChatTopic, "arena-say", this.user, true);

        // Подключим WebSocket
        GAME.webSock.connect("/wargame/arena-hello", {name: "hello", message: "hello", date: "123456"});
    },
    //============================================================================================

    __cantLoadArenaError__: function (message) {
        this.__htmlShowMessage__(message, function () {
            window.location = "tavern";
        }.bind(this));
    },
    //============================================================================================

    /**
     * Вывод сообщения на экран в HTML
     * @param message
     * @param callback
     * @private
     */
    __htmlShowMessage__: function (message, callback) {
        alert(message);
        if (callback) {
            callback(message);
        }
    },
    //============================================================================================

    /**
     * Обработчик игровых событий
     * @param message
     * @private
     */
    __consumeGameEvent__: function (message) {

    }
    //============================================================================================
};