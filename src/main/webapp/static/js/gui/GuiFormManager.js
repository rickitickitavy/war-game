GAME.GuiFormManager = function (scene, flowCamera, modelsLibrary, renderer) {
    this.flowCamera = flowCamera;
    this.scene = scene;
    this.modelsLibrary = modelsLibrary;
    this.light = this.__createLight__();
    this.formZShift = 0.01;
    this.renderer = renderer;

    this.flowCamera.mouseDownEventListeners.push(this.__mouseDownListener__.bind(this));

    /**
     * канва для вывода текста
     */
    this.canvasDom = this.__createCanvas2D_DOM();
    this.canvas2D = this.__create2DCanvas__();
    this.paperMaterial = new THREE.CanvasTexture(this.canvas2D);

    /**
     * Объект бумаги, визуализирующей то, что написано на канвасе 2D
     */
    this.paper = this.__createPaper__();

    /**
     * Стек активных форм
     * @type {Array}
     */
    this.forms = [];
};

GAME.GuiFormManager.prototype = {
    constructor: GAME.GuiFormManager,

    createForm: function (x, y, width, height, modal, landscape) {
        var form = new GAME.GuiForm(x, y, width, height, this.modelsLibrary, this, modal, landscape);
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
                otherForm.scroll.position.z += this.formZShift;
            }.bind(this));
        }
    },
    //============================================================================

    showForm: function (form) {
        this.scene.add(form.object3D);
        form.object3D.position.set(0, 0, 0);

        // отодвинем предыдущие формы вниз.
        this.forms.forEach(function (form) {
            form.scroll.position.z -= this.formZShift;
        }.bind(this));

        this.forms.push(form);
    },
    //============================================================================

    render: function () {
        this.forms.forEach(this.__rearrangeForm__.bind(this));
        this.light.position.set(camera.position.x, camera.position.y, camera.position.z);
    },
    //============================================================================
    //============================================================================
    //============================================================================

    __createCanvas2D_DOM: function () {
        var canvasDom = document.createElement("canvas");
        canvasDom.setAttribute("width", "512");
        canvasDom.setAttribute("height", "512");
        return canvasDom;
    },

    //============================================================================

    __create2DCanvas__: function () {
        var canvas = this.canvasDom.getContext("2d");
        canvas.fillStyle = 0x44aaff88; //new THREE.Color(0x44, 0xaa, 0xff, 0x88);
        canvas.fillRect(0, 0, 1024, 1024);
        return canvas;
    },
    //============================================================================

    __createPaper__: function () {

    },
    //============================================================================

    __rearrangeForm__: function (form) {
        var camera = this.flowCamera.camera;
        form.object3D.position.set(camera.position.x, camera.position.y, camera.position.z);
        form.object3D.rotation.set(camera.rotation.x, camera.rotation.y, camera.rotation.z);
    },
    //============================================================================

    __createLight__: function () {
        var light = new THREE.PointLight(0xffff88, 2, 3, 1.0);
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
                if (form.controls[controlIndex].isButton) {
                    var intersects = this.flowCamera.rayCaster.intersectObjects([form.controls[controlIndex].scroll], true);
                    if (intersects.length > 0) {
                        if (form.controls[controlIndex].clickEvent) {
                            form.controls[controlIndex].clickEvent();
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