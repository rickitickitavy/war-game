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

    this.form = new GAME.GuiForm(-2, 1.0, 1.5, 2, true);

    this.labelWarriorName = null;
    this.buttonEditWarriorName = null;
    this.labelClassName = null;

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
     * Заполняет форму данными экипировки воина
     * @private
     */
    __fillForm__: function () {
        this.labelWarriorName.text = this.warriorMetadata.title;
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
                GAME.campaignCamp.backPresentedWarrior();
                GAME.campaignCamp.enableDetectSelection();
            }.bind(this));
        return button;
    },
    //=================================================================================================================
    __createButtonEditName__: function () {
        return this.form.createButton(1.3, -0.04, 0.09, 0.09, GAME.modelsLibrary.materials.guiEditButtonMaterial
            , function() {
                this.form.prompt("Переименование героя", "Введите новое имя героя", this.warriorMetadata.title, null,
                    function(form, newName){
                        // Проверить на повтор имени
                        GAME.apiRestClient.findPlayerHero(newName, function(newName, response){
                            if (response.result === ""){
                                this.warriorMetadata.title = newName;
                                this.labelWarriorName.text = newName;
                                this.warriorMetadata.needRename = true;
                                this.form.update(false);
                            } else {
                                // уже есть герой с такимименем
                                this.form.showMessage("Переименование героя", "В вашем отряде уже есть герой с именем " + newName);
                            }
                        }.bind(this, newName));
                    }.bind(this));
            }.bind(this));
    },
    //=================================================================================================================

    /**
     * Заполняет форму элементами для редактирования вариантов экипировки воина
     * @private
     */
    __prepareForm__: function () {
        var img = this.form.createImage(8, 8, 752, 1008, GAME.modelsLibrary.images.stones[0], 0, 0, 2048, 1024);
        img.opacity = 0.2;

        this.form.createText(35, 60, 180, 40, "Воин", 45, "#ffffff");
        this.labelWarriorName = this.form.createText(140, 60, 400, 40, "Имя воина", 45, "#ffff00");

        this.buttonEditWarriorName = this.__createButtonEditName__();
        this.__createButtonClose__();
    },
    //=========================================================================

};