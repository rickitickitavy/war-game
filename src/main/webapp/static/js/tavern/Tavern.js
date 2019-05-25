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

    // Место расположения плашек артефактов
    this.artifactsContainer = document.getElementById("artifactsContainer");

    // кол-во воинов в отряде
    this.mapInfoStartWarriorsCount = document.getElementById("mapInfoStartWarriorsCount");
    this.warriorCounterField = document.getElementById("warriorCounterField");
    this.mapInfoStartWarriorsCount.onchange = function(){
        this.warriorCounterField.innerHTML = this.heroes.filter(hero => hero.selected).length + " из " + this.mapInfoStartWarriorsCount.value;
    }.bind(this);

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
    __challengeToFightGoToCampaignCamp__: function () {
        window.location = "army";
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

                        GAME.apiRestClient.getPlayerArtifacts(
                            // После успешной загрузки артефактов для игрока
                            function (result) {
                                this.artifactsMetadata = JSON.parse(result.result);
                                this.__fillChallengeForm__();
                            }.bind(this));
                    }.bind(this));
            }.bind(this));

    },
    //=========================================================================================

    __fillChallengeForm__: function () {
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

        this.heroes.forEach(function (hero) {
            const row = document.createElement("tr");
            row.heroMetadata = hero;

            // имя и класс героя
            var cell = this.___createWarriorRow___(row, 280, "left");
            cell.innerHTML = hero.baseClassName + " \"" + hero.title + "\"";

            // боев. пока не считаем
            cell = this.___createWarriorRow___(row, 40, "right");

            // Смертей
            cell = this.___createWarriorRow___(row, 40, "right");
            cell.innerHTML = hero.deathCount;

            // Экипировки
            cell = this.___createWarriorRow___(row, 250, "right");
            const equipSelector = document.createElement("select");
            equipSelector.setAttribute("class", "blackSelector")
            cell.appendChild(equipSelector);

            hero.equipments.forEach(function (equipment) {
                const opt = document.createElement("option");
                opt.setAttribute("value", equipment.name);
                opt.innerHTML = equipment.name;
                equipSelector.appendChild(opt);
            }.bind(this));

            // ячейка для вывода цены
            var priceCell = this.___createWarriorRow___(row, 40, "right");


            row.onclick  = this.__warriorSelectionChanged__.bind(this, hero, equipSelector, row, priceCell);
            equipSelector.onchange = this.__warriorSelectionChanged__.bind(this, hero, equipSelector, row, priceCell);

            this.warriorPlatesContainer.appendChild(row);
        }.bind(this));

        // атефакты
        this.artifactsContainer.innerHTML = "";
        this.artifactsMetadata.forEach(function (artifactMetadata) {
            const plate = this.__createArtifactPlate__(artifactMetadata);
            this.artifactsContainer.appendChild(plate);
        }.bind(this));

        // Покажем окно
        this.challengesToFightContainer.style.width = "700px";
        this.challengesToFightContainer.removeChild(this.challengesToFightTable);
        this.challengesToFightContainer.appendChild(this.challengesToFightForm);

        this.mapInfoStartWarriorsCount.onchange();
    },
    //=========================================================================================

    __createArtifactPlate__: function (artifactMetadata) {

        const img = document.createElement("img");
        img.setAttribute("src", artifactMetadata.graphicsInfo.largeIcon);
        img.setAttribute("class", "artifactPlateIcon");
        img.setAttribute("title", artifactMetadata.title + "\r\n\r\n" + artifactMetadata.description);

        img.onclick = this.__artifactSelectChanged__.bind(this, artifactMetadata);

        return img;
    },
    //=========================================================================================

    /**
     * Вызывается при установке / снятии отметки на артефакте
     * @param artifactMetadata
     * @private
     */
    __artifactSelectChanged__: function (artifactMetadata, event) {
        const plate = event.target;
        if (!plate.checked) {
            // проверим, что отмечено не более, чем допустимо
            if (this.artifactsMetadata.filter(artifactMetadata => artifactMetadata.selected).length
                >= this.mapsList.find(mapInfo => mapInfo.fileName == this.mapSelectorField.value).artifactRules.maxStartCount) {
                // Превышает допустимое
                return;
            }
        }
        plate.checked = !plate.checked;
        artifactMetadata.selected = plate.checked;

        plate.setAttribute("class", "artifactPlateIcon" + (plate.checked ? " artifactPlateSelected" : ""));
    },
    //=========================================================================================

    /**
     * Создание ячейки в таблице
     * @param row
     * @param align
     * @returns {Element}
     * @private
     */
    ___createWarriorRow___: function (row, width, align) {
        const cell = document.createElement("td");
        cell.setAttribute("class", "selectWarriorTableCell");
        cell.setAttribute("style", "text-align: " + align + "; width: " + width + "px");
        row.appendChild(cell);
        return cell;
    },
    //=========================================================================================

    /**
     * реакция на изменение галочки отметки воина
     * @param element
     * @private
     */
    __warriorSelectionChanged__: function (metadata, equipSelector, row, priceCell) {
        if (!row.checked) {
            // Добавление воина в отряд. Проверим не слишком ли будет много
            if (this.heroes.filter(hero => hero.selected).length >= this.mapInfoStartWarriorsCount.value){
                return;
            }
        }

        row.checked = !row.checked;

        metadata.selected = row.checked;
        if (metadata.selected) {
            metadata.selectedEquip = metadata.equipments.find(equipment => equipment.name == equipSelector.value);
            priceCell.innerHTML = metadata.selectedEquip.cost + metadata.goldPrice;
        } else {
            priceCell.innerHTML = "";
        }

        row.setAttribute("class", row.checked ? "selectWarriorTableRowSelected" : "");

        this.warriorCounterField.innerHTML = this.heroes.filter(hero => hero.selected).length + " из " + this.mapInfoStartWarriorsCount.value;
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

