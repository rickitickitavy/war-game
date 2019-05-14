GAME.GameMetadata = function(externalShowErrorMethod, gameApiUrl){
    GAME.gameMetadata = this;

    /**
     * Методо тображения ошибки
     */
    this.showErrorMethod = externalShowErrorMethod;//.bind(this);

    this.gameApiUrl = gameApiUrl;

    /**
     * Базовые классы воинов
     */
    this.warriorsBaseClasses;

    /**
     * Классы оружия
     */
    this.weaponClasses;

    /**
     * Артефакты для героев
     */
    this.warriorArtifacts;

    /**
     * Заклинания игрока
     */
    this.playerSpells;

    /**
     * Артефакты для игроков
     */
    this.playerArtifacts;

    /**
     * Метаданные воинов, нанятых в отряд героя
     */
    this.playerHeroes;

    /**
     * Контекст пользователя
     */
    this.gameContextUUID;

    /**
     * массив методов загрузки данных, выполнеямых последовательно методом LoadAll()
     */
    this.loadMethodsList = [];


};

GAME.GameMetadata.prototype = {
  constructor: GAME.GameMetadata,

    /**
     * Загрузить все метаданные
     */
    loadAll: function(loadMetadataIsDoneCallback, loadGauge){
        this.loadGauge = loadGauge;
        this.loadMethodsList.push(this.__loadWarriorBaseClasses__.bind(this));
        this.loadMethodsList.push(this.__loadWeaponClasses__.bind(this));
        this.loadMethodsList.push(this.__loadPlayerSpells__.bind(this));
        this.loadMethodsList.push(this.__loadWarriorArtifacts__.bind(this));
        this.loadMethodsList.push(this.__loadPlayerArtifacts__.bind(this));
        this.loadMethodsList.push(this.__loadHeroes__.bind(this));


        this.loadMethodsList.push(loadMetadataIsDoneCallback);
        this.__resultReceived__(undefined);
    },
    //=========================================================================================

    /**
     * Поиск индекса в метаданных базового класса по его названию
     * @param name
     * @returns {*}
     */
    findWarriorBaseClassIndexByName: function(name){
        for (var index = 0; index < this.warriorsBaseClasses.length; index++){
            if (this.warriorsBaseClasses[index].title == name) {
                return this.warriorsBaseClasses[index];
            }
        }
        return null;
    },
    //=========================================================================================

    /**
     * Поиск индекса в метаданных базового класса по его названию
     * @param name
     * @returns {*}
     */
    findByName: function(name){
        return this.warriorsBaseClasses.find(warriorsBaseClass => {return warriorsBaseClass.title == name});
    },
    //=========================================================================================

    /**
     * Загрузка базовых классов воинов
     */
    __loadWarriorBaseClasses__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getBaseWarriorClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка классов оружия
     */
    __loadWeaponClasses__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWeaponClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка заклинаний игрока
     */
    __loadPlayerSpells__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerSpells",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка артефактов для воинов
     */
    __loadWarriorArtifacts__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWarriorArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка артефактов для игроков
     */
    __loadPlayerArtifacts__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка списка героев игрока
     */
    __loadHeroes__: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerHeroes",
            data: "contextId=" + this.gameContextUUID,
            success: this.__resultReceived__.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * прием всех ответов на запрос загрузки данных
     * @param response
     */
    __resultReceived__: function(response){
        if (response != undefined && response.failed ){
            this.showErrorMethod(response.errorMessage);
        } else {
            // а тут разберем что за ответ и приткнем данные куда надо
            this.loadGauge.incProgress();
            if (response != undefined) {
                switch (response.doneMethod) {
                    case "getBaseWarriorClasses" : {
                        this.warriorsBaseClasses = JSON.parse(response.result);
                        this.warriorsBaseClasses.findByName = this.findByName.bind(this);
                        break;
                    }
                    case "getWeaponClasses" : {
                        this.weaponClasses = JSON.parse(response.result);
                        break;
                    }
                    case "getPlayerSpells" : {
                        this.playerSpells = JSON.parse(response.result);
                        break;
                    }
                    case "getWarriorArtifacts" : {
                        this.warriorArtifacts = JSON.parse(response.result);
                        break;
                    }
                    case "getPlayerArtifacts" : {
                        this.playerArtifacts = JSON.parse(response.result);
                        break;
                    }
                    case "getPlayerHeroes" : {
                        this.playerHeroes = JSON.parse(response.result);
                        break;
                    }
                }
            }

            // а теперь вызовем следующий метод загрузки, если таковой есть
            if (this.loadMethodsList.length > 0){
                var loadMethod = this.loadMethodsList.shift().bind(this);
                loadMethod();
            }
        }
    },
    //=========================================================================================


};
