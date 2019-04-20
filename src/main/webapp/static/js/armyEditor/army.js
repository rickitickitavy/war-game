GAME.Army = function(dataLoadedCallback) {

    this.dataLoadedCallback = dataLoadedCallback;

    this.apiUrl = "game/api/";

    this.gameMetadata;

    /**
     * UUID контекста
     * @type {String}
     */
    this.gameContextUUID = undefined;

    // объект загрузки метаданных игры
    this.gameMetadata = new GameMetadata(this.showError, this.apiUrl);

    // Признак,что контекст технический
    $.ajax({
        url: this.apiUrl + "createTechnicalContext",
        data: "",
        success: this.__receiveCreateContextResult__.bind(this),
        dataType: "json"
    });

}

GAME.Army.prototype = {
    constructor: GAME.Army,

    /**
     * Показать сообщение об ошибке
     * @param errorMessage
     */
    showError: function(errorMessage){
        allert(errorMessage);
    },


    /**
     * реакция на получение ответа на запрос создания контекста
     * @param response
     */
    __receiveCreateContextResult__: function(response) {
        if (response.failed) {
            alert(response.errorMessage);
        } else {
            this.gameContextUUID = response.result;

            // и загрузим список героев игрока
            this.__loadHeroes__();

            // и загрузим метеданные
            this.gameMetadata.setGameContextId(this.gameContextUUID);
            this.gameMetadata.loadAll(this.__metadataLoadedCallback__.bind(this));
        }
    },

    __metadataLoadedCallback__: function(){
        this.dataLoadedCallback(this.gameMetadata);
    },

    /**
     * Загрузка списка героев игрока
     */
    __loadHeroes__(){
        $.ajax({
            url: this.apiUrl + "getPlayerHeroes",
            data: "contextId=" + this.gameContextUUID,
            success: this.__receiveHeroesListResult__.bind(this),
            dataType: "json"
        });
    },

    /**
     * Ответна запроссписка героев
     * @param result
     */
    __receiveHeroesListResult__(response){
        if (response.failed) {
            this.showError(response.errorMessage);
        } else {

        }
    }

};

var armyConfigurator;

function main(){
    armyConfigurator = new GAME.Army(initArmy3DGraphics);
}
