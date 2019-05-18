/**
 * Форма чата.
 * @param parentDom
 * @constructor
 */
GAME.ChatForm = function (topicName, sayToAllTopic, user) {
    this.inputMessage = document.getElementById("inputMessage");
    document.getElementById("sendMessageForm").onsubmit = this.__sendMessage__.bind(this);
    this.messagesList = document.getElementById("messagesList");
    this.messagesListContainer = document.getElementById("messagesListContainer");
    this.userList = document.getElementById("userList");

    this.topicName = topicName;
    this.sayToAllTopic = sayToAllTopic;

    GAME.webSock.subscribeToTopic("/topic/" + topicName, this.__incomeChatMessage__.bind(this));
    GAME.webSock.subscribeToTopic("/topic/" + topicName + "-wisper-" + user.toLowerCase(), this.__incomeChatMessage__.bind(this));

    this.userPlates = [];
//    GAME.webSock.subscribe("")
};

GAME.ChatForm.prototype = {
    constructor: GAME.ChatForm,

    /**
     * Реакция на нажатие кнопки Отправить сообщение
     * @private
     */
    __sendMessage__: function (e) {
        e.preventDefault();
        GAME.webSock.send("/wargame/" + this.sayToAllTopic, {name: "", message: this.inputMessage.value});
        this.inputMessage.value = "";
    },
    //===========================================================

    /**
     * Обработка события прихода сообщения в чат
     * @param messageText
     * @private
     */
    __incomeChatMessage__: function (messageText) {

        // посмотрим находится ли скроллер в самом низу. Если да, то после добавления сообщения будем пролистывать
        const mustScrollDown = this.messagesListContainer.scrollTop
            == (this.messagesListContainer.scrollHeight - this.messagesListContainer.clientHeight);


        const message = JSON.parse(messageText.body);
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        row.appendChild(cell);
        const color = message.wisp ? "gray" : "white";

        cell.innerHTML = "<span style='color: yellow; cursor: pointer'>" + message.name + (message.wisp ? " лично Вам " : "")
            + ": </span> &nbsp<span style='color: " + color + "'>"
            + message.message + "</span>";
        this.messagesList.appendChild(row);

        if (mustScrollDown) {
            this.messagesListContainer.scrollTop = this.messagesListContainer.scrollHeight - this.messagesListContainer.clientHeight;
        }

        this.__addOrRemoveUserFromList__(message);
    },
    //=========================================================================================

    /**
     * Добавляет или удаляет пользователя из списка, если в сообщении пришлы события входа или выхода
     * @param messageObject
     * @private
     */
    __addOrRemoveUserFromList__: function(messageObject){
        if (messageObject.connected){

            // Посмотрим нет ли уже готовой плашки
            var plateObj = this.userPlates[messageObject.name];
            if (!plateObj) {
                const plate = document.createElement("tr");
                plate.setAttribute("class", "userPlate");

                const cell = document.createElement("td");
                cell.setAttribute("class", "fullWidth userPlateCell");
                plate.appendChild(cell);

                const diF = document.createElement("div");
                diF.setAttribute("class", "userPlateDiv");
                diF.innerHTML = messageObject.name;
                cell.appendChild(diF);
                plateObj = {
                    dom: plate,
                };
                this.userPlates[messageObject.name] = plateObj;
            }
            this.userList.appendChild(plateObj.dom);
        } else if (messageObject.disconnected){
            var plateObj = this.userPlates[messageObject.name];
            if (plateObj) {
                this.userList.removeChild(plateObj.dom);
            } else {
                console.error("Удаление из списка пользователя \"" + messageObject.name + "\" которого там не было.");
            }

        }
    }
};