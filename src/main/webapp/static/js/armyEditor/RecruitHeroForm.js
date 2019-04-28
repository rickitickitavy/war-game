/**
 * Форма наема в армию нового героя
 * @param guiFormManager
 * @constructor
 */
GAME.RecruitHeroForm = function (guiFormManager, armyModelsLibrary, apiRestClient, campaignCamp) {
    this.apiRestClient = apiRestClient;
    this.guiFormManager = guiFormManager;
    this.modelsLibrary = armyModelsLibrary;
    this.campaignCamp = campaignCamp;

    this.textColorRegular = "#ffffff";
    this.textColorinfo = "#ffff00";

    this.labelDescription = undefined;
    this.labelWarriorsBaseClass = undefined;
    this.labelAbilities = undefined;
    this.labelSpells = undefined;
    this.labelRecruitCost = undefined;
    this.labelFightCost = undefined;


    this.form = new GAME.GuiForm(0.1, 1, 1.9, 2, this.modelsLibrary, this.guiFormManager, false);
    this.form.opacity = 0.15;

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
    set warriorsBaseClass(val) {
        this.warriorsBaseClassMetadata = val;
        this.form.textPageMaterial.clear();
        this.__fillForm__();
    },

    get warriorsBaseClass() {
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
    __createButtonOk__: function () {
        var button = this.form.createButton(1, -1.8, 0.15, 0.15
            , this.modelsLibrary.materials.guiOkButtonMaterial
            , this.__doRecruitAction__.bind(this));
        return button;
    },
    //=================================================================================================================

    /**
     * Создание всех текстовых данных на форме
     * @private
     */
    __createLabels__: function () {
        this.form.createText(500, 120, 2048, 180, "Нанять в отряд бойца ?", 130, this.textColorRegular);

        this.form.createText(100, 280, 520, 110, "Класс: ", 90, this.textColorRegular);
        this.labelWarriorsBaseClass = this.form.createText(620, 280, 1280, 110, "КЛАСС", 90, this.textColorinfo);

        this.form.createText(100, 420, 520, 110, "Способности: ", 90, this.textColorRegular);
        this.labelAbilities = this.form.createText(620, 420, 1280, 110, "СПОСОБНОСТИ", 90, this.textColorinfo);

        this.form.createText(100, 560, 520, 110, "Заклинания: ", 90, this.textColorRegular);
        this.labelSpells = this.form.createText(620, 560, 1280, 110, "ЗАКЛИНАНИЯ", 90, this.textColorinfo);

        this.form.createText(100, 700, 520, 110, "Цена наема: ", 90, this.textColorRegular);
        this.labelRecruitCost = this.form.createText(620, 700, 1280, 110, "0 золотых", 90, this.textColorinfo);

        this.form.createText(100, 840, 520, 110, "Цена боя: ", 90, this.textColorRegular);
        this.labelFightCost = this.form.createText(620, 840, 1280, 110, "0 золотых", 90, this.textColorinfo);

        this.form.createText(100, 980, 520, 110, "Описание: ", 90, this.textColorRegular);
        this.labelDescription = this.form.createText(620, 980, 1280, 800, "ОПИСАНИЕ", 90, this.textColorinfo);
        this.labelDescription.wrapText = true;


    },
    //=================================================================================================================

    __createDescription__: function () {

    },
    //=================================================================================================================

    __doRecruitAction__: function () {
        this.form.prompt("Наем в отряд героя " + this.warriorsBaseClassMetadata.title, "Введите имя нового героя:"
            , false, function (form, heroName) {

                this.apiRestClient.findPlayerHero(heroName, function(heroName, result){
                    if (result.result === ""){
                        // в отряде еще нет воина с таким именем. отправим запрос на создание
                        this.apiRestClient.createWarrior(this.warriorsBaseClassMetadata.title, heroName, 1, 1
                            , function(heroName, result){
                                // теперь сохраним в БД этого воина, чтобы он стал героем )))
                                this.apiRestClient.saveWarriorAmmunition(result.result, "Пустой", function(heroName, result){
                                    // Зачитаем структуры данных по созданному только что герою
                                    this.apiRestClient.findPlayerHero(heroName, function(heroName, result) {
                                        this.campaignCamp.reserveWarriorSlot(JSON.parse(result.result));
                                        this.form.showMessage("Пополнение отряда", "В вашем отряде появился новый герой " + this.warriorsBaseClassMetadata.title + " " + heroName);
                                    }.bind(this, heroName))
                                }.bind(this, heroName));
                            }.bind(this, heroName));
                    } else {
                        this.form.showMessage("Пополнение отряда", "В вашем отряде уже есть герой " + " " + " " + heroName);
                    }
                }.bind(this, heroName));

            }.bind(this));
    },
    //=================================================================================================================


};