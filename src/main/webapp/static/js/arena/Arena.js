/**
 * Главный класс игровой арены
 * @constructor
 */
GAME.Arena = function (user, privateContextTopic, publicContextTopic, tavernPublicChatTopic, arenaPublicChatTopic) {
    GAME.arena = this;

    this.user = user;
    this.privateContextTopic = privateContextTopic;
    this.publicContextTopic = publicContextTopic;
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
    __createPlaceZones__: function (userName) {
        if (!this.contextMetadata.context.gameRan) {

            const otherPlayerPlaceZoneMaterial = new THREE.MeshPhongMaterial({
                color: 0xff0000,
                transparent: true,
                opacity: 0.2
            });
            const thisPlayerPlaceZoneMaterial = new THREE.MeshPhongMaterial({
                color: 0x00ffff,
                transparent: true,
                opacity: 0.2
            });

            for (var index = 0; index < this.contextMetadata.context.players.length; index++) {
                const player = this.contextMetadata.context.players[index];

                if (!userName || userName == player.userName) {
                    const playerZone = this.contextMetadata.context.mapMetadata.playerStartZones[index];
                    player.startZone = playerZone;
                    const geo = new THREE.PlaneBufferGeometry((playerZone.bottomRightConner.x - playerZone.topLeftConner.x + 1) * GAME.userSettingsKeeper.arena.scale
                        , (playerZone.bottomRightConner.y - playerZone.topLeftConner.y + 1) * GAME.userSettingsKeeper.arena.scale
                        , 1, 1);

                    const mesh = new THREE.Mesh(geo
                        , player.userName == this.user
                            ? thisPlayerPlaceZoneMaterial
                            : otherPlayerPlaceZoneMaterial);

                    mesh.position.set((playerZone.topLeftConner.x + (playerZone.bottomRightConner.x - playerZone.topLeftConner.x + 1) / 2 - this.contextMetadata.context.mapMetadata.width / 2) * GAME.userSettingsKeeper.arena.scale
                        , 0.01
                        , (playerZone.topLeftConner.y + (playerZone.bottomRightConner.y - playerZone.topLeftConner.y + 1) / 2 - this.contextMetadata.context.mapMetadata.height / 2) * GAME.userSettingsKeeper.arena.scale);

                    player.startZoneObject3D = mesh;
                    mesh.rotation.x = -Math.PI / 2;

                    GAME.scene.add(mesh);
                }
            }
        }
    },
    //============================================================================================

    /**
     * Метод вызывается после того, как все объекты для работы ысены хагружены и сцена создана
     * @private
     */
    __arenaSceneLoaded__: function () {
        // this.__createPlaceZones__();
        this.contextMetadata.context.players.forEach(function (player) {
            this.__createPlayerObjects__(player);
        }.bind(this));

    },
    //============================================================================================

    /**
     * Инициализация вебсокетов и формы чата
     * @private
     */
    __initWebSockAndChat_: function () {
        // Подключим webSock
        new GAME.WebSock();

        GAME.webSock.subscribeToTopic("/topic/" + this.publicContextTopic, this.__receivePublicEvent__.bind(this));

        GAME.webSock.subscribeToTopic("/topic/" + this.privateContextTopic, this.__receivePrivateEvent__.bind(this));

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

    __receivePrivateEvent__: function (message) {
        const msg = JSON.parse(message.body);
        this.__consumeGameEvent__(msg);
    },
    //============================================================================================

    __receivePublicEvent__: function (message) {
        const msg = JSON.parse(message.body);
        if (msg.context.contextId == this.contextMetadata.context.contextId) {
            this.__consumeGameEvent__(msg);
        }
    },
    //============================================================================================

    /**
     * Обработчик игровых событий
     * @param message
     * @private
     */
    __consumeGameEvent__: function (msg) {
        switch (msg.eventType) {
            case "PLAY_PLAYER_ENTERED_TO_MAP":
                // игрок зашел на арену. проверим нет ли еще его данных
                const player = this.contextMetadata.context.players.find(player => player.userName == msg.params.player)
                if (!player) {
                    this.__appendPlayerToArena__(msg);
                }
                break;

            // отключение пользователя от игры.
            case "PLAYER_DISCONNECTED":
                // обработка отключения пользователя
                this.__disconnectPlayerFromGame__(msg);
                break;
        }
    },
    //============================================================================================

    /**
     * Обработка события отключения игрока от игры
     * @private
     */
    __disconnectPlayerFromGame__: function (msg) {
        // если игра еще не начата, то смело забиваем на игрока и удаляем все по нему
        if (!this.contextMetadata.context.gameRan) {
            var index = -1;
            const players = this.contextMetadata.context.players;
            for (i = 0; players.length; i++) {
                if (players[i].userName == msg.params.player) {
                    index = i;
                    break;
                }
            }
            if (index >= 0) {
                // игрок уже есть на арене или был. Надо его удалять и удалять его мусор
                const player = players[index];
                this.contextMetadata.context.players.splice(index, 1);
                this.__removePlayerFromArena__(player);
            }
        } else {
            // выдать на экран уведомление, что пользователь отключился. Владельцу предложить вариант завершить турнир,
            // а остальным покинуть или завершить. При этом идет ожидание возвращения игрока
        }
    },
    //============================================================================================

    /**
     * Добавить на арену игрока, место его войск и фигурки
     * @param metadata
     * @private
     */
    __appendPlayerToArena__: function (metadata) {
        // запросим данные
        if (this.user != metadata.params.player) {
            // TODO заменить на getPlayerFullData
            GAME.apiRestClient.getGameFullData(function (result) {
                    const newPlayer = JSON.parse(result.result).players.find(player => player.userName == metadata.params.player);
                    this.contextMetadata.context.players.push(newPlayer);
                    this.__createPlayerObjects__(newPlayer);
                }.bind(this)
                ,
                // при сбое
                function (result) {
                    window.location = "tavern";
                }.bind(this));
        }
    },
    //============================================================================================

    /**
     * Создает объекты игрока
     * @param player
     * @private
     */
    __createPlayerObjects__: function (player) {
        this.__createPlaceZones__(player.userName);

        const createWarriors = function () {
            player.warriors.forEach(function (warrior) {
                const warriorObject = new GAME.ArenaWarriorObject(player, warrior);
                warrior.warriorObject.visible = true;
            }.bind(this));
        }.bind(this);

        // это первое подключение к арене
        if (!this.contextMetadata.context.gameRan) {
            // это режим расстановки воинов. Так как это первый вход на арену, то воины там еще не
            // расставлены и их надо расставить в первичном виде на зоне расстановки ЭТОГО игрока

            // проверим, что воины не расставлены
            if (player.warriors.find(warrior => warrior.coords.x < 10)) {

                var index = 0;
                const zCoord = player.startZone.topLeftConner.y + 1 + 3 * this.contextMetadata.context.mapMetadata.simpleUnitSize / 2;
                var xCoord = player.startZone.topLeftConner.x + this.contextMetadata.context.mapMetadata.simpleUnitSize / 2;

                const putNextWarrior = function (result) {
                    if (result) {
                        // пришел ответ от предыдущего вызова
                        const coords = JSON.parse(result.result);

                        player.warriors[index].coords.x = coords.x;
                        player.warriors[index].originalCoords.x = coords.x;
                        player.warriors[index].coords.y = coords.y;
                        player.warriors[index].originalCoords.y = coords.y;

                        index++;
                        xCoord += 1 + this.contextMetadata.context.mapMetadata.simpleUnitSize;
                    }

                    if (index < player.warriors.length) {
                        GAME.apiRestClient.moveWarriorTo(player.warriors[index].id
                            , xCoord
                            , zCoord
                            , putNextWarrior
                            // сбой
                            , function () {
                                window.location = "tavern";
                            }.bind(this));
                    } else {
                        // все завершено. вызовем расстановку воинов
                        createWarriors();
                    }
                }.bind(this);

                putNextWarrior();
            } else {
                createWarriors();
            }
        } else {
            // это режим игры.  Расставим воинов как они есть в данных
            createWarriors();
        }

    },
    //============================================================================================

    /**
     * Удалить воинов игрока, локации, данные и освободить память
     * @param userName
     * @private
     */
    __removePlayerFromArena__: function (player) {
        if (player.startZoneObject3D) {
            GAME.scene.remove(player.startZoneObject3D);
            player.startZoneObject3D.geometry.dispose();
            player.startZoneObject3D.material.dispose();

            // Удаление воинов
            player.warriors.forEach(function (warrior) {
                if (warrior.warriorObject) {
                    warrior.warriorObject.dispose();
                    warrior.warriorObject = null;
                }
            }.bind(this));
        }
    },
    //============================================================================================

    /**
     * Добавляет на арене воина
     * @param player
     * @param warrior
     * @private
     */
    __appendWarriorToArena__: function (player, warrior) {
        GAME.gameMetadata.findWarriorBaseClassByName(warrior.baseClassName);
    },
    //============================================================================================
};