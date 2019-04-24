GAME.GuiFormManager = function (scene, flowCamera, modelsLibrary, renderer) {
    this.flowCamera = flowCamera;
    this.scene = scene;
    this.modelsLibrary = modelsLibrary;
    this.light = this.__createLight__();
    this.renderer = renderer;

    this.flowCamera.mouseDownEventListeners.push(this.__mouseDownListener__.bind(this));

    /**
     * Стек активных форм
     * @type {Array}
     */
    this.forms = [];
};

GAME.GuiFormManager.prototype = {
    constructor: GAME.GuiFormManager,

    createForm: function (x, y, width, height, modal) {
        var form = new GAME.GuiForm(x, y, width, height, this.modelsLibrary, this, modal);
        return form;
    },
    //============================================================================

    hideForm: function (form) {
        if (this.forms[this.forms.length - 1] !== form) {
            console.error("closing not last opened form. rejected");
        } else {
            this.forms.pop();
            this.scene.remove(form.object3D);
            this.forms.forEach(function (otherForm) {
                otherForm.moveToFront();
            }.bind(this));
        }
    },
    //============================================================================

    showForm: function (form) {
        this.scene.add(form.object3D);
        form.object3D.position.set(0, 0, 0);

        form.bringToFront();

        // отодвинем предыдущие формы вниз.
        this.forms.forEach(function (form) {
            form.moveToBack();
        }.bind(this));

        this.forms.push(form);
    },
    //============================================================================

    /**
     * Необходимо вызывать перед каждым рендерингом, если камера подвижна. Метод смещает объекты форм под камеру
     * и меняет их поворот, чтобы они были всегда под камерой неподвижно
     */
    render: function () {
        this.forms.forEach(this.__rearrangeForm__.bind(this));
        this.light.position.set(camera.position.x, camera.position.y, camera.position.z);
    },
    //============================================================================
    //============================================================================
    //============================================================================

    __rearrangeForm__: function (form) {
        var camera = this.flowCamera.camera;
        form.object3D.position.set(camera.position.x, camera.position.y, camera.position.z);
        form.object3D.rotation.set(camera.rotation.x, camera.rotation.y, camera.rotation.z);
    },
    //============================================================================

    __createLight__: function () {
        var light = new THREE.PointLight(0xffffff, 2, 4, 0.1);
        this.scene.add(light);
        light.castShadow = false;
        return light;
    },
    //============================================================================

    __mouseDownListener__: function (mouseEvent) {
        if (this.forms.length > 0) {
            this.flowCamera.rayCaster.setFromCamera(this.flowCamera.mousePosition, this.flowCamera.camera);
            // есть активные формы. ПОищем пересечения с контролами
            var form = this.forms.slice(-1).pop();
            for (var controlIndex = 0; controlIndex < form.controls.length; controlIndex++) {
                if (form.controls[controlIndex].isGeometry) {
                    var intersects = this.flowCamera.rayCaster.intersectObjects([form.controls[controlIndex].geometry], true);
                    if (intersects.length > 0) {
                        if (form.controls[controlIndex].clickEvent) {
                            form.controls[controlIndex].clickEvent(form.controls[controlIndex]);
                        }
                        return true;
                    }
                }
            }

            return form.isModal;
        } else {
            return false;
        }
    },
//============================================================================

}
;