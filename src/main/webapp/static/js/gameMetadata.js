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
     * Заклинания игрока
     */
    playerSpells;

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
     * Методотображения ошибки
     */
    showErrorMethod;

    constructor(externalShowErrorMethod){
        this.loadMethodsList = [];
        this.self = this;
        this.showErrorMethod = externalShowErrorMethod.bind(this);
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
        this.loadMethodsList.push(loadMetadataIsDoneCallback);
        this.resultReceived(undefined);
    }

    /**
     * Загрузка базовых классов воинов
     */
    loadWarriorBaseClasses(){
        $.ajax({
            url: Army.apiUrl + "getBaseWarriorClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка классов оружия
     */
    loadWeaponClasses(){
        $.ajax({
            url: Army.apiUrl + "getWeaponClasses",
            data: "contextId=" + this.gameContextUUID,
            success: this.resultReceived.bind(this),
            dataType: "json"
        });
    }

    /**
     * Загрузка заклинаний игрока
     */
    loadPlayerSpells(){
        $.ajax({
            url: Army.apiUrl + "getPlayerSpells",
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
                }
            }

            // а теперь вызовем следующий метод загрузки, если таковой есть
            if (this.loadMethodsList.length > 0){
                var loadMethod = this.loadMethodsList.shift().bind(this);
                loadMethod();
            }
        }
    }

}