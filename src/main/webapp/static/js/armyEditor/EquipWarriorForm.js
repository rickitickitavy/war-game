/**
 * Форма экипировки героев в отряде
 *
 * @param guiFormManager
 * @param armyModelsLibrary
 * @param apiRestClient
 * @param campaignCamp
 * @constructor
 */
GAME.EquipWarriorForm = function () {
    GAME.equipWarriorForm = this;

    this.warriorMetadata = null;

    this.form = new GAME.GuiForm(-2, 1.0, 4, 2, true);
    this.form.opacity = 1;
    this.__prepareForm__();
};

GAME.EquipWarriorForm.prototype = {
    constructor: GAME.EquipWarriorForm,

    show: function(warriorMetadata){
        this.warriorMetadata = warriorMetadata;
        this.__fillForm__();
        this.form.show();
    },
    //=========================================================================

    /**
     * Заполняет форму данными экипировки воина
     * @private
     */
    __fillForm__: function () {

    },
    //=========================================================================

    /**
     * Заполняет форму элементами для редактирования вариантов экипировки воина
     * @private
     */
    __prepareForm__: function () {
        this.form.createImage(8, 8 ,2032, 1370, GAME.modelsLibrary.images.stones[1], 0, 0, 2048, 2048);
    },
    //=========================================================================

};