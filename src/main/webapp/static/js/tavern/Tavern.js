/**
 * Таверна. Место, где игроки могут общаться между собой
 * @param parentDom
 * @param height    - высота в px, % и прочее. строковый параметр
 * @constructor
 */
GAME.Tavern = function (user) {

    this.user = user;

    this.challengesToFight = document.getElementById("challengesToFight");

    this.lockScreenCursor = new GAME.HtmlLockScreenCursor();
    new GAME.ApiRestClient("", this.lockScreenCursor, this.__showMessage__.bind(this));
    this.chatForm = null;


    GAME.apiRestClient.createTechnicalContext(function (result){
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
    start: function(){

    },
    //=========================================================================================

    /**
     * Метод вывода сообщения
     * @param message
     * @param callback
     * @private
     */
    __showMessage__: function(message, callback){
        alert(message);
        if (callback){
            callback(message);
        }
    },
    //=========================================================================================

    /**
     * Продолжение инициализации формы таверны после получения ID технического контекста
     * @private
     */
    __chainInit__: function(){
        new GAME.WebSock();

        // Подключимся к чатовой форме
        this.chatForm = new GAME.ChatForm("tavernChat", "tavern-sayToAll", this.user);

        // Подключим WebSocket
        GAME.webSock.connect("/wargame/tavern-hello", {name: "hello", message: "hello", date: "123456"});
    },
    //=========================================================================================

};

