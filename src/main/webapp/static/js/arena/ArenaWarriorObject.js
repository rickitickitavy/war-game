/**
 * Объкт воина на карте
 * @constructor
 */

GAME.ArenaWarriorObject = function(playerMetadata, warriorMetadata){
    this.playerMetadata = playerMetadata;
    this.warriorMetadata = warriorMetadata;

    warriorMetadata.warriorObject = this;

    this.__visible__ = false;
    this.__disposed__ = false;

    this.classMetadata = GAME.gameMetadata.findWarriorBaseClassByName(warriorMetadata.warriorBaseClass);
    this.object3D = GAME.gameMetadata.createWarriorObject3DByWarriorClassName(warriorMetadata.warriorBaseClass);

    this.wayController = new GAME.WayController();
};

GAME.ArenaWarriorObject.prototype = {
    constructor: GAME.ArenaWarriorObject,

    /**
     * анимация различных эффектов и передвижение воина
     */
    animate: function(){
        // работа контроллера перемещения
        this.wayController.animate();
    },
    //===============================================================================

    /**
     * Удалить объект воина со сцены
     */
    dispose: function(){
        if (!this.__disposed__) {
            this.__removeFromScene__();

            this.object3D.traverse(function (child) {
                if (child.material) {
                    child.material.dispose();
                }
                if (child.geometry) {
                    child.geometry.dispose();
                }
            }.bind(this));

            this.__disposed__ = true;
        }
    },
    //===============================================================================

    /**
     * Удалить объект воина со сцены
     */
    __removeFromScene__: function(){
        if (this.__visible__ && ! this.__disposed__){
            GAME.scene.remove(this.object3D);
            this.__visible__ = false;
        }
    },
    //===============================================================================

    /**
     * Преобразовывает координаты
     * @param x
     * @param y
     * @private
     */
    __translateGameCoordsToMap__: function(coords){
        return {
            x: (coords.x / GAME.userSettingsKeeper.constants.lengthOfSampleLength - GAME.arena.contextMetadata.context.mapMetadata.width / 2) * GAME.userSettingsKeeper.arena.scale ,
            y: 0,
            z: (coords.y / GAME.userSettingsKeeper.constants.lengthOfSampleLength - GAME.arena.contextMetadata.context.mapMetadata.height / 2) * GAME.userSettingsKeeper.arena.scale ,
        }
    },
    //===============================================================================

    __translateMapCoordsToGame__: function(coords){
        return {
            x: coords.x * GAME.userSettingsKeeper.constants.lengthOfSampleLength / GAME.userSettingsKeeper.arena.scale  + GAME.arena.contextMetadata.context.mapMetadata.width / 2,
            y: 0,
            z: coords.z * GAME.userSettingsKeeper.constants.lengthOfSampleLength / GAME.userSettingsKeeper.arena.scale  + GAME.arena.contextMetadata.context.mapMetadata.width / 2,
        }
    },
    //===============================================================================

    /**
     * Вставить воина в сцену
     */
    __appendToScene__: function(){
        if (!this.__visible__ && ! this.__disposed__){
            const coords = this.__translateGameCoordsToMap__(this.warriorMetadata.coords);
            this.object3D.position.set(coords.x, coords.y, coords.z);
            GAME.scene.add(this.object3D);
            this.__visible__ = true;
        }

    },
    //===============================================================================

    set visible(value){
        if (value) {
            this.__appendToScene__();
        } else {
            this.__removeFromScene__();
        }
    }

};