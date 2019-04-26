/**
 * Класс, выполняющий запросы к игровому движку
 * @param externalShowErrorMethod
 * @param gameApiUrl
 * @constructor
 */
GAME.API = function (externalShowErrorMethod, contextUUID) {

    this.externalShowErrorMethod = externalShowErrorMethod;
    this.gameApiUrl = "game/api/";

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
        // контекст технический
        $.ajax({
            url: Game.apiUrl + "createTechnicalContext",
            data: "",
            success: callback,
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
    findPlayerHero: function(heroName, callback){
        // контекст технический
        $.ajax({
            url: this.apiUrl + "findPlayerHero",
            data: "heroName=" + heroName,
            success: callback,
            error: this.__responseFailed__.bind(this),
            dataType: "json"
        });
    },
    //=============================================================================================

    __responseFailed__: function (result) {
        if (result.responseJSON.error) {
            this.externalShowErrorMethod(result.responseJSON.error);
        } else {
            this.externalShowErrorMethod(result.responseJSON);
        }
    }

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
