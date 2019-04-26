/**
 * Класс, выполняющий запросы к игровому движку
 * @param externalShowErrorMethod
 * @param lockCursor  - форма-блокиратор UI, для показа во время запросов к серверу
 * @param gameApiUrl
 * @constructor
 */
GAME.API = function (contextUUID, lockCursor, externalShowErrorMethod) {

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

GAME.API.prototype = {
    constructor: GAME.API,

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
     * @param heroName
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

//
// Game
// {
//
//     static
//     apiUrl = "game/api/";
//
//     /**
//      * UUID контекста
//      * @type {String}
//      */
//     gameContextUUID = undefined;
//
//     /**
//      * Признак,что контекст технический
//      * @param isTechical
//      */
//     createContext: function (isTechical) {
//         this.isTechnical = isTechical;
//
//         if (isTechical) {
//             // контекст технический
//             $.ajax({
//                 url: Game.apiUrl + "createTechnicalContext",
//                 data: "",
//                 success: this.receiveCreateContextResult,
//                 dataType: "json"
//             });
//         }
//     }
//
//     /**
//      * реакция на получение ответа на запрос создания контекста
//      * @param response
//      */
//     receiveCreateContextResult(response)
//     {
//         if (response.failed) {
//             alert(response);
//         } else {
//             this.gameContextUUID = response.result;
//         }
//     }
// }
