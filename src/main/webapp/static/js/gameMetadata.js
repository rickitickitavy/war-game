var GameMetadata = class {
    /**
     * Базовые классы воинов
     */
    warriorsBaseClasses;

    /**
     * Классы оружия
     */
    weaponClasses;

    /**
     * Артефакты для героев
     */
    warriorArtifacts;

    /**
     * Заклинания игрока
     */
    playerSpells;

    /**
     * Артефакты для игроков
     */
    playerArtifacts;

    /**
     * контекст
     */
    self;

    /**
     * Контекст пользователя
     */
    gameContextUUID;

    /**
     * массив методов загрузки данных, выполнеямых последовательно методом LoadAll()
     */
    loadMethodsList;

    /**
     * Методо тображения ошибки
     */
    showErrorMethod;

    gameApiUrl;

    constructor(externalShowErrorMethod, gameApiUrl){
        this.loadMethodsList = [];
        this.self = this;
        this.showErrorMethod = externalShowErrorMethod.bind(this);
        this.gameApiUrl = gameApiUrl;
    }

    /**
     * Задать контекст игры
     * @param contextId
     */
    setGameContextId(gameContextUUID){
        this.gameContextUUID = gameContextUUID;
    }

    /**
     * Загрузить все метаданные
     */
    loadAll(loadMetadataIsDoneCallback){
        this.loadMethodsList.push(this.loadWarriorBaseClasses);
        this.loadMethodsList.push(this.loadWeaponClasses);
        this.loadMethodsList.push(this.loadPlayerSpells);
        this.loadMethodsList.push(this.loadWarriorArtifacts);
        this.loadMethodsList.push(this.loadPlayerArtifacts);
        this.loadMethodsList.push(loadMetadataIsDoneCallback);
        this.resultReceived(undefined);
    }

    /**
     * Загрузка базовых классов воинов
     */
    loadWarriorBaseClasses(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getBaseWarriorClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка классов оружия
     */
    loadWeaponClasses(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWeaponClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка заклинаний игрока
     */
    loadPlayerSpells(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerSpells",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка артефактов для воинов
     */
    loadWarriorArtifacts(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getWarriorArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка артефактов для игроков
     */
    loadPlayerArtifacts(callback){
        if (callback != undefined){
            this.loadMethodsList.push(callback);
        }
        $.ajax({
            url: this.gameApiUrl + "getPlayerArtifacts",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * прием всех ответов на запрос загрузки данных
     * @param response
     */
    resultReceived (response){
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
                }
            }

            // а теперь вызовем следующий метод загрузки, если таковой есть
            if (this.loadMethodsList.length > 0){
                var loadMethod = this.loadMethodsList.shift().bind(this);
                loadMethod();
            }
        }
    }

    findWarriorBaseClassByName(name){
        for (var index = 0; index < this.warriorsBaseClasses.length; index++){
            if (this.warriorsBaseClasses[index].title == name) {
                return this.warriorsBaseClasses[index];
            }
        }
        return null;
    }

}