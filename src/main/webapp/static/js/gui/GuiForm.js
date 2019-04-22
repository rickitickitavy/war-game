GAME.GuiForm = function(x, y, width, height, modelsLibrary, guiFormManager, modal, landscape){
    this.modelsLibrary = modelsLibrary;
    this.guiFormManager = guiFormManager;
    this.isForm = true;
    this.landscape = landscape == undefined ? false : landscape;
    this.controls = [];

    this.x = x;
    this.y = y;

    this.isModal = modal;

    this.object3D = new THREE.Group();

    this.scroll = new THREE.Group();

    var geo = new THREE.PlaneBufferGeometry((this.landscape ? height : width) / 4, (this.landscape ?  width : height) / 4, 2, 2);
    var paper = new THREE.Mesh(geo, modelsLibrary.materials.guiFormMaterial);
    paper.position.z = 0;
    paper.position.x = x;
    paper.position.y = y;
    if (this.landscape){
        paper.rotation.z = Math.PI /2;
    }
    this.scroll.add(paper);
    this.scroll.position.z = -1;

    this.object3D.add(this.scroll);
};

GAME.GuiForm.prototype = {
    constructor: GAME.GuiForm,

    show: function () {
        this.controls.forEach(function(control){
            if (control.isText){
                // control.draw();
                // control.
            }
        }.bind(this));
        this.guiFormManager.showForm(this);
    },

    hide: function () {
        // this.controls.
        this.guiFormManager.hideForm(this);
    },

    createButton: function (x, y, width, height, material, clickEvent) {
        var button = new GAME.GuiButton(x + this.x, y + this.y, width, height, material, clickEvent);
        this.scroll.add(button.scroll);
        this.controls.push(button);
        return button;
    },

    createText: function(x, y, width, height, text, fontSize, fontColor){
        var text = new GAME.GuiText(x, y, width, height, text, fontSize, fontColor);
        this.controls.push(text);
        return text;
    }

};