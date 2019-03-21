class Army {

    static apiUrl = "game/api/";

    /**
     * UUID контекста
     * @type {String}
     */
    gameContextUUID = undefined;
    self;

    /**
     * Признак,что контекст технический
     * @param isTechical
     */
    constructor() {
        self = this;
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
        }
    }

    /**
     * Загрузка списка героевигрока
     */
    loadHeroes(){
        $.ajax({
            url: Army.apiUrl + "loadPlayerHeroes",
            data: "contextId=" + self.gameContextUUID,
            success: self.receiveHeroesListResult,
            dataType: "json"
        });
    }

    /**
     * Ответна запроссписка героев
     * @param result
     */
    receiveHeroesListResult(result){
        if (response.failed) {
            alert(response.errorMessage);
        } else {

        }
    }

}

armyConfigurator = new Army();