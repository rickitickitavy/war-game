/**
 * Форма наема в армию нового героя
 * @param guiFormManager
 * @constructor
 */
GAME.RecruitHeroForm = function(guiFormManager, armyModelsLibrary) {
    this.guiFormManager = guiFormManager;
    this.armyModelsLibrary = armyModelsLibrary;

    this.textColorRegular = "#ffffff";
    this.textColorinfo = "#ffff00";

    this.labelDescription = undefined;
    this.labelWarriorsBaseClass = undefined;


    this.form = new GAME.GuiForm(0.1, 1, 1.9, 2, this.armyModelsLibrary, this.guiFormManager, false);

    this.__createLabels__();

    this.buttonOk = this.__createButtonOk__();

    this.warriorsBaseClassMetadata = undefined;
};
//=================================================================================================================
//=================================================================================================================


GAME.RecruitHeroForm.prototype = {
    constructor: GAME.RecruitHeroForm,

    show: function () {
        this.form.show();
    },
    //=================================================================================================================

    hide: function () {
        this.form.hide();
    },

    //=================================================================================================================
    //=================================================================================================================
    //=================================================================================================================


    /**
     * установка метаданных класса, которые надо отобразить на форму
     * @param val
     */
    set warriorsBaseClass(val){
        this.warriorsBaseClassMetadata = val;
        this.form.textPageMaterial.clear();
        this.__fillForm__();
    },

    get warriorsBaseClass(){
        return this.warriorsBaseClassMetadata;
    },

    //=================================================================================================================
    //=================================================================================================================
    //=================================================================================================================

    /**
     * Заполнить форму из метаданных
     * @private
     */
    __fillForm__: function () {
        if (this.warriorsBaseClassMetadata !== undefined) {
            this.labelWarriorsBaseClass.text = this.warriorsBaseClassMetadata.title;
            this.labelDescription.text = this.warriorsBaseClassMetadata.description;
            this.form.update(false);
        }
    },
    //=================================================================================================================

    /**
     * Нажатие на кнопку НАНЯТЬ
     * @private
     */
    __createButtonOk__: function(){
        var button = this.form.createButton(1, -1.8, 0.15, 0.15
            , this.armyModelsLibrary.materials.guiOkButtonMaterial
            , this.__doRecruitAction__.bind(this));
        return button;
    },
    //=================================================================================================================

    /**
     * Создание всех текстовых данных на форме
     * @private
     */
    __createLabels__: function(){
        this.form.createText(200, 120, 2048, 180, "Нанять в отряд бойца ?", 130, this.textColorRegular);
        this.form.createText(100, 280, 2048, 110, "Класс: ", 90, this.textColorRegular);
        this.labelWarriorsBaseClass = this.form.createText(420, 280, 2048, 110, "КЛАСС", 90, this.textColorinfo);

        this.form.createText(100, 420, 2048, 110, "Описание: ", 90, this.textColorRegular);
        this.labelDescription = this.form.createText(420, 420, 1480, 500, "ОПИСАНИЕ", 90, this.textColorinfo);
        this.labelDescription.wrapText = true;
    },
    //=================================================================================================================

    __createDescription__: function(){

    },
    //=================================================================================================================

    __doRecruitAction__: function(){

    },
    //=================================================================================================================


};