GAME.GameMetadata = function(externalShowErrorMethod, gameApiUrl){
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
    loadAll: function(loadMetadataIsDoneCallback){
        this.loadMethodsList.push(this.loadWarriorBaseClasses.bind(this));
        this.loadMethodsList.push(this.loadWeaponClasses.bind(this));
        this.loadMethodsList.push(this.loadPlayerSpells.bind(this));
        this.loadMethodsList.push(this.loadWarriorArtifacts.bind(this));
        this.loadMethodsList.push(this.loadPlayerArtifacts.bind(this));
        this.loadMethodsList.push(this.__loadHeroes__.bind(this));


        this.loadMethodsList.push(loadMetadataIsDoneCallback);
        this.resultReceived(undefined);
    },
    //=========================================================================================

    /**
     * Загрузка базовых классов воинов
     */
    loadWarriorBaseClasses: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getBaseWarriorClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка классов оружия
     */
    loadWeaponClasses: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWeaponClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка заклинаний игрока
     */
    loadPlayerSpells: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerSpells",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка артефактов для воинов
     */
    loadWarriorArtifacts: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWarriorArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * Загрузка артефактов для игроков
     */
    loadPlayerArtifacts: function(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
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
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    },
    //=========================================================================================

    /**
     * прием всех ответов на запрос загрузки данных
     * @param response
     */
    resultReceived: function(response){
        if (response != undefined && response.failed ){
            this.showErrorMethod(response.errorMessage);
        } else {
            // а тут разберем что за ответ и приткнем данные куда надо
            if (response != undefined) {
                switch (response.doneMethod) {
                    case "getBaseWarriorClasses" : {
                        this.warriorsBaseClasses = JSON.parse(response.result);
                        this.warriorsBaseClasses.findByName = this.findWarriorBaseClassByName.bind(this);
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

    findWarriorBaseClassByName: function(name){
        for (var index = 0; index < this.warriorsBaseClasses.length; index++){
            if (this.warriorsBaseClasses[index].title == name) {
                return this.warriorsBaseClasses[index];
            }
        }
        return null;
    },
    //=========================================================================================


};
