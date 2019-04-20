GAME.GuiForm = function(position, size, modelsLibrary, guiFormManager, landscape){
    this.position = position;
    this.size = size;
    this.modelsLibrary = modelsLibrary;
    this.guiFormManager = guiFormManager;
    this.landscape = landscape == undefined ? false : landscape;

    this.object3D = new THREE.Group();

    var geo = new THREE.PlaneBufferGeometry((this.landscape ? size.y : size.x) / 4, (this.landscape ?  size.x : size.y) / 4, 2, 2);
    this.paper = new THREE.Mesh(geo, modelsLibrary.materials.guiFormMaterial);
    this.paper.position.z = -1;
    this.paper.position.x = position.x;
    this.paper.position.y = position.y;
    if (this.landscape){
        this.paper.rotation.z = Math.PI /2;
    }
    this.object3D.add(this.paper);
};

GAME.GuiForm.prototype = {
    constructor: GAME.GuiForm,

    show: function () {
        this.guiFormManager.showForm(this);
    },

    hide: function () {
        this.guiFormManager.hideForm(this);
    },
};