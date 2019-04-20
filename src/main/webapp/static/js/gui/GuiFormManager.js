GAME.GuiFormManager = function (scene, flowCamera, modelsLibrary) {
    this.flowCamera = flowCamera;
    this.scene = scene;
    this.modelsLibrary = modelsLibrary;
    this.light = this.__createLight__();
    this.formZShift = 0.01;

    /**
     * Стек активных форм
     * @type {Array}
     */
    this.forms = [];
};

GAME.GuiFormManager.prototype = {
    constructor: GAME.GuiFormManager,

    createForm: function (position, size, landscape) {
        var form = new GAME.GuiForm(position, size, this.modelsLibrary, this, landscape);
        return form;
    },
    //============================================================================

    hideForm: function (form) {
        if (this.forms[this.forms.length - 1] !== form){
            console.error("closing not last opened form. rejected");
        } else {
            this.forms.pop();
            this.scene.remove(form.object3D);
            this.forms.forEach(function(otherForm){
                otherForm.object3D.position.z += this.formZShift;
            }.bind(this));
        }
    },
    //============================================================================

    showForm: function (form) {
        this.scene.add(form.object3D);
        form.object3D.position.set(0, 0, 0);

        // отодвинем предыдущие формы вниз.
        this.forms.forEach(function (form) {
            form.paper.position.z -= this.formZShift;
        }.bind(this));

        this.forms.push(form);
        form.paper.position.z = -1;
    },
    //============================================================================

    render: function () {
        this.forms.forEach(this.__rearrangeForm__.bind(this));
        this.light.position.set(camera.position.x, camera.position.y, camera.position.z);
    },
    //============================================================================

    __rearrangeForm__: function (form) {
        var camera = this.flowCamera.camera;
        form.object3D.position.set(camera.position.x, camera.position.y, camera.position.z);
        form.object3D.rotation.set(camera.rotation.x, camera.rotation.y, camera.rotation.z);
    },
    //============================================================================

    __createLight__: function () {
        var light = new THREE.PointLight(0xffaa88, 2.9, 3, 1.0);
        this.scene.add(light);
        light.castShadow = false;
        return light;
    },
    //============================================================================

};