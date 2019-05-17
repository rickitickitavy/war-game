GAME.WebSock = function () {
    GAME.webSock = this;

    this.WS_INIT_URL = "wsInit";
    this.stompClient = null;
    this.connected = false;

    this.subscribes = [];

    this.connect();
};


GAME.WebSock.prototype = {
    constructor: GAME.WebSock,

    subscribeToTopic: function (topicName, callback) {
        if (this.connected) {
            this.stompClient.subscribe(topicName, callback);
        }
        this.subscribes.push({
            callback: callback,
            topicName: topicName,
        });
    },
    //==============================================================================
    connect: function () {
        var socket = new SockJS(this.WS_INIT_URL);
        this.stompClient = Stomp.over(socket);
        this.stompClient.connect({}, function (frame) {
            // this.setConnected(true);
            console.log('Connected: ' + frame);
            this.connected = true;
            this.__reSubscribe__();
            this.stompClient.send("/wargame/hello", {}, JSON.stringify({'name': "hello", message: "hello"}));
        }.bind(this));
    },
    //==============================================================================

    disconnect: function () {
        if (this.stompClient !== null) {
            this.stompClient.disconnect();
        }
        this.connected = false;
        console.log("Disconnected");
    },
    //==============================================================================

    /**
     * Переподписаться на все, что было ранее
     * @private
     */
    __reSubscribe__: function(subscribes){
        if (this.connected) {
            const subscr = subscribes == null ? this.subscribes : subscribes;
            subscr.forEach(function (subsribtion) {
                this.stompClient.subscribe(subsribtion.topicName, subsribtion.callback);
            }.bind(this));
        }
        return this.connected;
    }
    //==============================================================================
};


// $(function () {
//     $("form").on('submit', function (e) {
//         e.preventDefault();
//     });
//     $("#connect").click(function () {
//         connect();
//     });
//     $("#disconnect").click(function () {
//         disconnect();
//     });
//     $("#send").click(function () {
//         sendName();
//     });
// });