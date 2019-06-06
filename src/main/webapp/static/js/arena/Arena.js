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
    document.getElementById("inputMessage").style.borderColor = "#303030";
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
                        new GAME.ArenaScene().start(this.contextMetadata, this.__arenaSceneLoaded__.bind(this));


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
     * Рассполагает на сцене зоны расстановки войск своих и вражеских
     * @private
     */
    __createPlaceZones__: function () {
        const otherPlayerPlaceZoneMaterial = new THREE.MeshPhongMaterial({
            color: 0x00ff00,
            transparent: true,
            opacity: 0.2
        });
        const thisPlayerPlaceZoneMaterial = new THREE.MeshPhongMaterial({
            color: 0xff0000,
            transparent: true,
            opacity: 0.2
        });

        for (var index = 0; index < this.contextMetadata.context.players.length; index++) {
            const player = this.contextMetadata.context.players[index];
            const playerZone = this.contextMetadata.context.mapMetadata.playerStartZones[index];
            const geo = new THREE.PlaneBufferGeometry(playerZone.bottomRightConner.x - playerZone.topLeftConner.x + 1
                , playerZone.bottomRightConner.y - playerZone.topLeftConner.y + 1
                , 1, 1);

            const mesh = new THREE.Mesh(geo
                , player.userName == this.user
                    ? thisPlayerPlaceZoneMaterial
                    : otherPlayerPlaceZoneMaterial);

            mesh.position.set(playerZone.topLeftConner.x + (playerZone.bottomRightConner.x - playerZone.topLeftConner.x + 1) / 2 - this.contextMetadata.context.mapMetadata.width / 2
                , 0.01
                , playerZone.topLeftConner.y + (playerZone.bottomRightConner.y - playerZone.topLeftConner.y + 1) / 2 - this.contextMetadata.context.mapMetadata.height / 2);

            player.startZoneObject3D = mesh;
            mesh.rotation.x = -Math.PI / 2;

            GAME.scene.add(mesh);
        }
    },
    //============================================================================================

    /**
     * Преобразует трехмерные координаты в координаты экрана
     * @param position
     * @private
     */
    __projectVector3ToScreenXY__: function(position) {

        var vector = position.clone();
        var widthHalf = window.innerWidth / 2;
        var heightHalf = (window.innerHeight / 2);

        vector.project(GAME.camera);

        vector.x = ( vector.x * widthHalf ) + widthHalf;
        vector.y = -( vector.y * heightHalf ) + heightHalf;
        vector.z = 0;

        return vector;
    },
    //============================================================================================


    /**
     * Метод вызывается после того, как все объекты для работы ысены хагружены и сцена создана
     * @private
     */
    __arenaSceneLoaded__: function () {
        this.__createPlaceZones__();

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