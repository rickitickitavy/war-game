/**
 * Таверна. Место, где игроки могут общаться между собой
 * @param parentDom
 * @param height    - высота в px, % и прочее. строковый параметр
 * @constructor
 */
GAME.Tavern = function (parentDom, height) {
    this.domElement = document.createElement("div");
    this.domElement.setAttribute("style", "left: 0px; width: 100%; height: " + height + "; background-color: black; opacity: 0.2");
    parentDom.appendChild(this.domElement);

    this.chatDiv = document.createElement("div");
    this.chatDiv.setAttribute("style", "width: 900px; height: 400px; background-color: green; color: yellow;");
    this.domElement.appendChild(this.chatDiv);

    this.lockScreenCursor = new GAME.HtmlLockScreenCursor();
    new GAME.ApiRestClient("", this.lockScreenCursor, this.__showMessage__.bind(this));

    GAME.apiRestClient.createTechnicalContext(function (result){
        GAME.apiRestClient.gameContextUUID = result.result;
        this.__chainInit__();
    }.bind(this));

    new GAME.WebSock();
    GAME.webSock.subscribeToTopic("/topic/tavernChat", this.__incomeChatMessage__.bind(this));
};

GAME.Tavern.prototype = {
    constructor: GAME.MainMenu,

    /**
     * запуск работы таверны
     */
    start: function(){

    },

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
        GAME.webSock.connect();
    },
    //=========================================================================================

    __incomeChatMessage__: function(messageText){
        const message = JSON.parse(messageText.body);
        this.chatDiv.innerHTML += "</br>" + message.message;
    },
    //=========================================================================================


};

