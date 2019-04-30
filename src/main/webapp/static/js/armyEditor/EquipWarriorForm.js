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

    show: function (warriorMetadata) {
        this.warriorMetadata = warriorMetadata;
        this.__fillForm__();
        this.form.show();
    },
    //=========================================================================

    /**
     * Нажатие на кнопку НАНЯТЬ
     * @private
     */
    __createButtonClose__: function () {
        var button = this.form.createButton(1, -1.8, 0.15, 0.15
            , GAME.modelsLibrary.materials.guiCancelButtonMaterial
            , function () {
                this.form.hide();
                GAME.flowCamera.enabled = true;
            }.bind(this));
        return button;
    },
    //=================================================================================================================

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
        var img = this.form.createImage(8, 8, 2032, 1370, GAME.modelsLibrary.images.stones[1], 0, 0, 2048, 2048);
        img.opacity = 0.2;

        this.__createButtonClose__();
    },
    //=========================================================================

};