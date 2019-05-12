/**
 * Класс, выполняющий запросы к игровому движку
 * @param externalShowErrorMethod
 * @param lockCursor  - форма-блокиратор UI, для показа во время запросов к серверу
 * @param gameApiUrl
 * @constructor
 */
GAME.ApiRestClient = function (contextUUID, lockCursor, externalShowErrorMethod) {
    GAME.apiRestClient = this;
    this.externalShowErrorMethod = externalShowErrorMethod;
    this.gameApiUrl = "game/api/";
    this.lockCursor = lockCursor;

    // this.apiUrl = "game/api/";

    /**
     * UUID текущего контекста
     * @type {String}
     */
    this.gameContextUUID = contextUUID;

};

GAME.ApiRestClient.prototype = {
    constructor: GAME.ApiRestClient,

    /**
     * создать контекст
     * @param isTechical
     */
    createTechnicalContext: function (callback) {
        this.lockCursor.show();
        // контекст технический
        $.ajax({
            url: Game.gameApiUrl + "createTechnicalContext",
            data: "",
            success: function (response) {
                this.lockCursor.hide();
                callback(response)
            }.bind(this),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * Загрузить параметры героя и все варианты аммуниции
     * @param heroName
     * @param callback
     */
    findPlayerHero: function (heroName, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "findPlayerHero",
            data: "contextId=" + this.gameContextUUID + "&heroName=" + heroName,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * добавить воина на карту
     * @param warriorBaseClassName
     * @param heroName
     * @param x
     * @param y
     * @param callback
     */
    createWarrior: function (warriorBaseClassName, heroName, x, y, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "createWarrior",
            data: "contextId=" + this.gameContextUUID
             + "&warriorBaseClassName=" + warriorBaseClassName
             + "&heroName=" + heroName
             + "&x=" + x
             + "&y=" + y,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * Удалить воина с карты
     * @param warriorId
     * @param callback
     */
    removeWarrior: function (warriorId, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "removeWarrior",
            data: "contextId=" + this.gameContextUUID
             + "&warriorId=" + warriorId,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * Выдать воину оружие
     * @param warriorId
     * @param callback
     */
    giveWeaponToWarrior: function (warriorId, weaponName, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "giveWeaponToWarrior",
            data: "contextId=" + this.gameContextUUID
             + "&warriorId=" + warriorId
             + "&weaponName=" + weaponName,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * добавить воина на карту
     * @param heroName
     * @param callback
     */
    saveWarriorAmmunition: function (warriorId, ammunitionName, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "saveWarriorAmmunition",
            data: "contextId=" + this.gameContextUUID
             + "&warriorId=" + warriorId
             + "&ammunitionName=" + ammunitionName,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * Запросить всех воинов на карте по одному или всем игрокам
     * @param heroName
     * @param callback
     */
    getPlayerWarriors: function (ownedByPlayerName, callback) {
        this.lockCursor.show();
        $.ajax({
            url: this.gameApiUrl + "getPlayerWarriors",
            data: "contextId=" + this.gameContextUUID
             + "&ownedByPlayerName=" + warriorId,
            success: this.__parseSuccessResponse__.bind(this, callback),
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    /**
     * Разбор нормального ответа от вызванного сервиса. В нем может быть ошибка
     */
    __parseSuccessResponse__: function (callback, response) {
        this.lockCursor.hide();
        if (response.failed) {
            this.externalShowErrorMethod(response.errorCode + ": " + response.errorMessage);
        } else {
            callback(response);
        }
    },
    //=============================================================================================

    __responseFailed__: function (result) {
        this.lockCursor.hide();
        if (result.responseJSON.message) {
            this.externalShowErrorMethod(result.responseJSON.message);
        } else {
            this.externalShowErrorMethod(result.responseJSON.error);
        }
    },
    //=============================================================================================

};
