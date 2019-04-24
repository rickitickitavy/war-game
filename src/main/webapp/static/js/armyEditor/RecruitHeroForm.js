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


    this.form = new GAME.GuiForm(0.3, 1, 1.5, 2, this.armyModelsLibrary, this.guiFormManager, false);

    this.__createHeaders__();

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
            this.form.update(false);
        }
    },
    //=================================================================================================================

    /**
     * Нажатие на кнопку НАНЯТЬ
     * @private
     */
    __createButtonOk__: function(){
        var button = this.form.createButton(0.3, -1.8, 0.15, 0.15
            , this.armyModelsLibrary.materials.guiOkButtonMaterial
            , this.__doRecruitAction__.bind(this));
        return button;
    },
    //=================================================================================================================

    /**
     * Заголовок формы
     * @private
     */
    __createHeaders__: function(){
        this.headerText = this.form.createText(100, 140, 2048, 150, "Нанять в отряд", 130, this.textColorRegular);
        this.labelWarriorsBaseClass = this.form.createText(840, 140, 2048, 150, "КЛАСС", 130, this.textColorinfo);

    },
    //=================================================================================================================

    __createDescription__: function(){

    },
    //=================================================================================================================

    __doRecruitAction__: function(){

    },
    //=================================================================================================================


};