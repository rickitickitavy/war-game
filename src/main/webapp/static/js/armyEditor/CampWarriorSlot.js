/**
 * Слот вокруг костра для нанятого героя.
 * @param position
 * @param gameMetadata
 * @param warriorId
 * @constructor
 */
GAME.CampWarriorSlot = function(position, gameMetadata, warriorId){
    /**
     * Данные класса воина
     * @type {undefined}
     */
    this.warriorsBaseClassMetadata = undefined;
    this.position = position;

    this.gameMetadata = gameMetadata;
    if (gameMetadata == undefined){
        console.error("gameMetadata can't be undefined");
    }

    this.warriorId = warriorId;

    this.warriorMetadata = this.__getMetadataFromGlobal__();
};

GAME.CampWarriorSlot.prototype = {
    constructor: GAME.CampWarriorSlot,

    __getMetadataFromGlobal__: function(){
        return undefined;
    }
};
