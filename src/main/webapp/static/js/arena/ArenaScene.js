/**
 * Класс трехмерной сцены арены
 */

GAME.ArenaScene = function(){
    GAME.arenaScene = this;

    this.callbackWhenLoaded = null
};

GAME.ArenaScene.prototype = {
    constructor: GAME.ArenaScene,

    //=================================================================================
    /**
     * Загрузка всех необходимых текстур, моделей и прочего
     */
    loadSceneObjects: function(callbackWhenLoaded, errorCallback){
        this.callbackWhenLoaded = callbackWhenLoaded;
    },
    //=================================================================================

    /**
     * Запуск сцены
      */
    start: function(){

    },
    //=================================================================================

};