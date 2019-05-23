/**
 * Таверна. Место, где игроки могут общаться между собой
 * @param parentDom
 * @param height    - высота в px, % и прочее. строковый параметр
 * @constructor
 */
GAME.Tavern = function (user) {

    this.user = user;

    this.challengesToFight = document.getElementById("challengesToFight");

    // Контейнер, содержащий либо плашки открытых вызовов, либо форму формирования вызова на бой
    this.challengesToFightContainer = document.getElementById("challengesToFightContainer");

    // Форма бросания вызова. На ней набирается отряд
    this.challengesToFightForm = document.getElementById("challengesToFightForm");

    // кнопка подтверждения вызова на форме вызова на бой
    this.buttonChallengeToFightOk = document.getElementById("buttonChallengeToFightOk");
    this.buttonChallengeToFightOk.onclick = this.__chellengeToFightOk__.bind(this);

    // кнопка отмены вызова на форме вызова на бой
    this.buttonChallengeToFightCancel = document.getElementById("buttonChallengeToFightCancel");
    this.buttonChallengeToFightCancel.onclick = this.__challengeToFightCancel__.bind(this);

    // кнопка перехода в лагерь отряда на форме вызова на бой
    this.buttonGoToCampaignCamp = document.getElementById("buttonGoToCampaignCamp");
    this.buttonGoToCampaignCamp.onclick = this.__challengeToFightGoToCampaignCamp__.bind(this);

    // таблица, в которую надо помещать плашки открытых вызовов
    this.challengesToFightTable = document.getElementById("challengesToFightTable");

    // Кнопка бросить вызов  под плашками с открытими играми
    this.buttonChallengeToFight = document.getElementById("buttonChallengeToFight");
    this.buttonChallengeToFight.onclick = this.__openChellengeToFightForm__.bind(this);

    // Выпадающий список с картами
    this.mapSelectorField = document.getElementById("mapSelector");
    this.mapSelectorField.onchange = this.__newMapSelected__.bind(this);

    // поля описания карты
    this.descriptionField = document.getElementById("mapInfoDescription");
    this.playersCountField = document.getElementById("mapInfoPlayersCount");
    this.mapSizeField = document.getElementById("mapInfoMapSize");
    this.unitSizeField = document.getElementById("mapInfoUnitSize");
    this.startArtifactsCountField = document.getElementById("mapInfoArtifactAvailableAtStart");
    this.expandArtifactsAtRoundsField = document.getElementById("mapInfoArtifactExtendsAtRounds");

    // место для расположения плашек воинов
    this.warriorPlatesContainer = document.getElementById("warriorPlatesContainer");

    // Объект блокировки экрана при запросах на сервер
    this.lockScreenCursor = new GAME.HtmlLockScreenCursor();
    new GAME.ApiRestClient("", this.lockScreenCursor, this.__showMessage__.bind(this));
    this.chatForm = null;

    this.challengesToFightContainer.removeChild(this.challengesToFightForm);

    GAME.apiRestClient.createTechnicalContext(function (result) {
        GAME.apiRestClient.gameContextUUID = result.result;
        this.__chainInit__();
    }.bind(this));

};

GAME.Tavern.prototype = {
    constructor: GAME.MainMenu,
    //=========================================================================================

    /**
     * запуск работы таверны
     */
    start: function () {

    },
    //=========================================================================================

    /**
     * Метод вывода сообщения
     * @param message
     * @param callback
     * @private
     */
    __showMessage__: function (message, callback) {
        alert(message);
        if (callback) {
            callback(message);
        }
    },
    //=========================================================================================

    /**
     * Переход в лагерь отряда
     * @private
     */
    __challengeToFightGoToCampaignCamp__: function(){
        window.location="army";
    },
    //=========================================================================================

    /**
     * Продолжение инициализации формы таверны после получения ID технического контекста
     * @private
     */
    __chainInit__: function () {
        new GAME.WebSock();

        // Подключимся к чатовой форме
        this.chatForm = new GAME.ChatForm("tavernChat", "tavern-sayToAll", this.user);

        // Подключим WebSocket
        GAME.webSock.connect("/wargame/tavern-hello", {name: "hello", message: "hello", date: "123456"});
    },
    //=========================================================================================

    /**
     * Функция вызова на бой при нажатии кнопки вызова на бой
     * @private
     */
    __openChellengeToFightForm__: function () {
        GAME.apiRestClient.getPlayerHeroes(
            // Запрос успешен
            function (result) {
                this.heroes = JSON.parse(result.result);
                // Запросим список доступных карт
                GAME.apiRestClient.getMapsList(
                    // Карты успешно загружены
                    function (result) {
                        this.mapsList = JSON.parse(result.result);

                        this.mapSelectorField.innerHTML = "";

                        // заполним список карт
                        this.mapsList.forEach(function (mapInfo) {
                            const mapPlate = document.createElement("option");
                            mapPlate.setAttribute("value", mapInfo.fileName);
                            mapPlate.innerHTML = mapInfo.name;
                            this.mapSelectorField.appendChild(mapPlate);
                        }.bind(this));

                        // покажем параметры первой карты в списке
                        this.__newMapSelected__();

                        // Заполним список воинов
                        this.warriorPlatesContainer.innerHTML = "";


                        // Покажем окно
                        this.challengesToFightContainer.style.width = "700px";
                        this.challengesToFightContainer.removeChild(this.challengesToFightTable);
                        this.challengesToFightContainer.appendChild(this.challengesToFightForm)
                    }.bind(this));
            }.bind(this));

    },
    //=========================================================================================

    /**
     * Функция подтверждения вызова на бой с формы вызова на бой
     * @private
     */
    __chellengeToFightOk__: function () {
    },
    //=========================================================================================

    /**
     * Функция отмены вызова на бой с формы вызова на бой
     * @private
     */
    __challengeToFightCancel__: function () {
        this.challengesToFightContainer.style.width = "300px";
        this.challengesToFightContainer.removeChild(this.challengesToFightForm);
        this.challengesToFightContainer.appendChild(this.challengesToFightTable)
    },
    //=========================================================================================

    /**
     * Действие при выборе новой карты в списке
     * @param element
     * @private
     */
    __newMapSelected__: function (element) {

        const mapInfo = this.mapsList.find(mapInfo => mapInfo.fileName == this.mapSelectorField.value);

        this.descriptionField.innerHTML = mapInfo.description;
        this.playersCountField.innerHTML = mapInfo.maxPlayersCount;
        this.mapSizeField.innerHTML = mapInfo.width + " x " + mapInfo.width;
        this.unitSizeField.innerHTML = mapInfo.simpleUnitSize;
        this.startArtifactsCountField.innerHTML = mapInfo.artifactRules.maxStartCount;
        this.expandArtifactsAtRoundsField.innerHTML = mapInfo.artifactRules.additionalArtifactRoundNumbers;

    },
    //=========================================================================================
    //=========================================================================================



};

