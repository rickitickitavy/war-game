GAME.ArmyEditorDecorator = function (scene, render, armyModelsLibrary) {
    this.scene = scene;
    this.render = render;
    this.armyModelsLibrary = armyModelsLibrary;

    this.mercenaries = []; // наемники у беседки. Базовые классы

    this.mercenaryArbor = undefined;
};

GAME.ArmyEditorDecorator.prototype = {
    constructor: GAME.ArmyEditorDecorator,

    /**
     * наполнить мир редактора объектами
     */
    decorate: function () {
        this.__setMercenaryArbor__();
        this.__setMercenaryLargeArbor__();
        this.__setWell_1__();
        this.__setChair__();
        this.__setSky__();
    },

    __setMercenaryArbor__: function () {
        var arbor = this.armyModelsLibrary.arbor.clone();
        arbor.scale.set(2.0, 1.6, 2.0);
        arbor.position.set(18, 0.1, 0);
        this.scene.add(arbor);
    },

    __setMercenaryLargeArbor__: function () {
        var arbor = this.armyModelsLibrary.largeArbor.clone();
        arbor.position.set(-12, 1.7, 2.5);
        arbor.rotation.y = Math.PI / 8;
        this.scene.add(arbor);
    },

    __setWell_1__: function () {
        var well = this.armyModelsLibrary.well_1.clone();
        well.scale.set(0.02, 0.02, 0.02);
        well.position.set(10, 0, 0);
        well.rotation.x = -Math.PI / 2;
        well.rotation.z = Math.PI / 3;
        this.scene.add(well);
    },

    __setLamp__: function () {
        var object = this.armyModelsLibrary.wallMountedTorch.clone();
        // object.scale.set(2, 2, 2);
        object.position.set(0, 5, 9);
        // object.rotation.x = -Math.PI / 2;
        object.rotation.y = -Math.PI / 2;
        this.scene.add(object);
    },

    __setChair__: function () {
        var well = this.armyModelsLibrary.chair.clone();
        well.scale.set(0.02, 0.02, 0.02);
        well.position.set(5, 1, -1);
        well.rotation.x = -Math.PI / 2;
        this.scene.add(well);
    },

    __setSky__: function () {
        var skyGeo = new THREE.SphereBufferGeometry(999, 72, 36, 5 * Math.PI / 4, Math.PI / 2, 0, Math.PI / 3);
        var sky = new THREE.Mesh(skyGeo, this.armyModelsLibrary.materials.skyMaterial);
        // sky.position.set(0, 3, 0.5);
        sky.position.set(0, -570, 0.5);
        // sky.rotation.x = - Math.PI / 30;
        scene.add(sky);
    }

};