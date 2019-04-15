var Army = class {

    static apiUrl = "game/api/";

    dataLoaded = null;

    gameMetadata;

    /**
     * UUID контекста
     * @type {String}
     */
    gameContextUUID = undefined;

    /**
     * Показать сообщение об ошибке
     * @param errorMessage
     */
    showError(errorMessage){
        allert(errorMessage);
    }

    /**
     * Признак,что контекст технический
     * @param isTechical
     */
    constructor(dataLoaded) {
        // объект загрузки метаданных игры
        this.gameMetadata = new GameMetadata(this.showError);

        this.dataLoaded = dataLoaded;

        // контекст технический
        $.ajax({
            url: Army.apiUrl + "createTechnicalContext",
            data: "",
            success: this.receiveCreateContextResult.bind(this),
            dataType: "json"
        });
    }

    /**
     * реакция на получение ответа на запрос создания контекста
     * @param response
     */
    receiveCreateContextResult(response) {
        if (response.failed) {
            alert(response.errorMessage);
        } else {
            this.gameContextUUID = response.result;

            // и загрузим список героев игрока
            this.loadHeroes();

            // изагрузим метеданные
            this.gameMetadata.setGameContextId(this.gameContextUUID);
            this.gameMetadata.loadAll(this.metadataLoadedCallback.bind(this));
        }
    }

    metadataLoadedCallback(){
        this.dataLoaded(this.gameMetadata);
    }

    /**
     * Загрузка списка героев игрока
     */
    loadHeroes(){
        $.ajax({
            url: Army.apiUrl + "getPlayerHeroes",
            data: "contextId=" + this.gameContextUUID,
            success: this.receiveHeroesListResult.bind(this),
            dataType: "json"
        });
    }

    /**
     * Ответна запроссписка героев
     * @param result
     */
    receiveHeroesListResult(response){
        if (response.failed) {
            alert(response.errorMessage);
        } else {

        }
    }

}

var armyConfigurator;

function main(){
    armyConfigurator = new Army(initArmy3DGraphics);
}
