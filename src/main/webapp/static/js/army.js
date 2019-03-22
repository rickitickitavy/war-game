var Army = class {

    static apiUrl = "game/api/";

    gameMetadata;

    /**
     * UUID контекста
     * @type {String}
     */
    gameContextUUID = undefined;

    /**
     * Контекст
     */
    self;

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
    constructor() {
        self = this;

        // объект загрузки метаданных игры
        this.gameMetadata = new GameMetadata(this.showError);

        // контекст технический
        $.ajax({
            url: Army.apiUrl + "createTechnicalContext",
            data: "",
            success: this.receiveCreateContextResult,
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
            self.gameContextUUID = response.result;

            // и загрузим список героев игрока
            self.loadHeroes();

            // изагрузим метеданные
            self.gameMetadata.loadAll();
        }
    }

    /**
     * Загрузка списка героев игрока
     */
    loadHeroes(){
        $.ajax({
            url: Army.apiUrl + "getPlayerHeroes",
            data: "contextId=" + self.gameContextUUID,
            success: self.receiveHeroesListResult,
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

armyConfigurator = new Army();