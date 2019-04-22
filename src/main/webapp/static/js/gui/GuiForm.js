GAME.GuiForm = function(x, y, width, height, modelsLibrary, guiFormManager, modal, landscape){
    this.modelsLibrary = modelsLibrary;
    this.guiFormManager = guiFormManager;
    this.isForm = true;
    this.controls = [];

    this.x = x;
    this.y = y;

    this.isModal = modal;



    this.object3D = new THREE.Group();

    this.scroll = new THREE.Group();
    this.textPageMaterial = new GAME.GuiTextPaper(2048, 1024);
    this.textPageMaterial.init();
    this.textPage = this.__createtextPage__();

    this.papirus = this.__createPapirus__(x, y, width, height, modelsLibrary, landscape || false);
    this.scroll.add(this.papirus);
    this.scroll.add(this.textPage);
    this.textPage.z = 0.001;
    this.scroll.position.z = -1;

    this.object3D.add(this.scroll);


    // guiFormManager.scene.add(this.textPage);
    // this.textPage.position.set(-10, 3, 10);
};

GAME.GuiForm.prototype = {
    constructor: GAME.GuiForm,

    show: function () {
        this.textPageMaterial.clear();
        this.textPage.position.x = this.x;
        this.textPage.position.y = this.y;
        this.controls.forEach(function(control){
            if (control.isText){
                control.draw();
            }
        }.bind(this));
        this.guiFormManager.showForm(this);
    },

    hide: function () {
        this.guiFormManager.hideForm(this);
    },

    createButton: function (x, y, width, height, material, clickEvent) {
        var button = new GAME.GuiButton(x + this.x, y + this.y, width, height, material, clickEvent);
        this.scroll.add(button.scroll);
        this.controls.push(button);
        return button;
    },

    createText: function(x, y, width, height, text, fontSize, fontColor){
        var text = new GAME.GuiText(x, y, width, height, text, fontSize, fontColor, this.textPageMaterial);
        this.controls.push(text);
        return text;
    },

    __createPapirus__: function (x, y, width, height, modelsLibrary, landscape) {
        var geo = new THREE.PlaneBufferGeometry((landscape ? height : width) / 4, (landscape ?  width : height) / 4, 2, 2);
        var papirus = new THREE.Mesh(geo, modelsLibrary.materials.guiFormMaterial);
        papirus.position.z = 0;
        papirus.position.x = x;
        papirus.position.y = y;
        if (landscape){
            papirus.rotation.z = Math.PI /2;
        }
        return papirus;
    },

    __createtextPage__: function () {
        var geo = new THREE.PlaneBufferGeometry(3/6, 3/6, 1, 1);
        var textPage = new THREE.Mesh(geo, this.textPageMaterial.material);
        textPage.position.set(0, 0, 0.001);
        return textPage;
    }

};