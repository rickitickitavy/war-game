var GameMetadata = class {
    /**
     * Базовые классы воинов
     */
    warriorsBaseClasses;

    /**
     * контекст
     */
    self;

    loadMethodsList;

    /**
     * Методотображения ошибки
     */
    showErrorMethod;

    constructor(externalShowErrorMethod){
        loadMethodsList = [];
        self = this;
        showErrorMethod = externalShowErrorMethod;
    }

    /**
     * Загрузить все метаданные
     */
    loadAll(){
        loadMethodsList.push(self.loadWarriorBaseClasses);
        resultReceived(undefined);
    }

    /**
     * Загрузка базовых классов воинов
     */
    loadWarriorBaseClasses(){
        $.ajax({
            url: Army.apiUrl + "getBaseWarriorClasses",
            data: "contextId=" + self.gameContextUUID,
            success: self.resultReceived,
            dataType: "json"
        });
    }

    /**
     * прием всех ответов на запрос загрузки данных
     * @param response
     */
    resultReceived(response){
        if (response.failed && response != undefined){
            self.showErrorMethod(response.errorMessage);
        } else {
            // а тут разберем что за ответ и приткнем данные куда надо
            if (response != undefined) {
                switch (response.doneMethod) {
                    case "getBaseWarriorClasses" : {
                        self.warriorsBaseClasses = response.result;
                        break;
                    }
                }
            }

            // а теперь вызовем следующий метод загрузки, если таковой есть
            if (self.loadMethodsList.length > 0){
                loadMethod = self.loadMethodsList.shift();
                loadMethod();
            }
        }
    }

}