GAME.ArmyModelsLibrary = function (loadProgressCallback) {
    this.loadProgressCallback = loadProgressCallback;
    this.loadMethodsList = [];

    this.loadMethodsList.push(this.__loadArbor__);
    this.loadMethodsList.push(this.__loadLargeArbor__);
    this.loadMethodsList.push(this.__loadWell_1__);
    this.loadMethodsList.push(this.__loadChair__);
    this.loadMethodsList.push(this.__loadWallLamp__);


    this.arbor = undefined;
    this.largeArbor = undefined;
    this.well_1 = undefined;
    this.trees = [];
    this.wallLamp = undefined;

    this.buildingsModelFilesPath = "models/buildings/";
    this.interriorModelFilesPath = "models/interior/";
};

GAME.ArmyModelsLibrary.prototype = {
    constructor: GAME.ArmyModelsLibrary,

    getObjectsCount: function () {
        return this.loadMethodsList.length;
    },

    loadLibrary: function () {
        this.__nextLoad__();
    },

    __loadWell_1__: function () {
        this.__loadObject3DS__(this.buildingsModelFilesPath + "well_1/", this.buildingsModelFilesPath + "well_1/Well N070710.3DS", function (object) {
            this.well_1 = object;
        }.bind(this));
    },

    __loadArbor__: function () {
        this.__loadObject3DS__(this.buildingsModelFilesPath, this.buildingsModelFilesPath + "arbor.3ds", function (object) {
            this.arbor = object;
        }.bind(this));
    },

    __loadLargeArbor__: function () {
        this.__loadObject3DS__(this.buildingsModelFilesPath, this.buildingsModelFilesPath + "largeArbor.3ds", function (object) {
            var arbor = new THREE.Group();

            object.scale.set(0.02, 0.02, 0.008);
            object.rotation.x = -Math.PI / 2;
            arbor.add(object);

            var basePointLight = new THREE.PointLight(0xffaa66, 2, 6, 1.0);
            basePointLight.castShadow = true;
            basePointLight.position.set(0, 0.8, -2.6);
            arbor.add(basePointLight);

            basePointLight = new THREE.PointLight(0xffaa66, 2, 6, 1.0);
            basePointLight.castShadow = true;
            basePointLight.position.set(0, 0.8, 1.6);
            arbor.add(basePointLight);

            // basePointLight = new THREE.PointLight(0xffaa66, 2, 6, 1.0);
            // basePointLight.castShadow = true;
            // basePointLight.position.set(0, 0.8, 1.6);
            // var bulbMat = new THREE.MeshStandardMaterial({
            //     emissive: 0xffffee,
            //     emissiveIntensity: 1,
            //     color: 0x000000
            // });
            //
            // var bulbGeometry = new THREE.SphereBufferGeometry(0.02, 16, 8);
            // basePointLight.add( new THREE.Mesh( bulbGeometry, bulbMat ) );
            //

            arbor.add(basePointLight);
            this.largeArbor = arbor;
        }.bind(this));
    },

    __loadChair__: function () {
        this.__loadObject3DS__(this.buildingsModelFilesPath, this.buildingsModelFilesPath + "barstool Venus.3DS", function (object) {
            this.chair = object;
        }.bind(this));
    },

    __loadWallLamp__: function () {
        this.__loadObjectFBX__(this.interriorModelFilesPath + "streetLamp/", this.interriorModelFilesPath + "streetLamp/Low Poly Lamp.fbx", function (object) {
            var lamp = new THREE.Group();

            // object.rotation.z = -Math.PI / 2;
            lamp.add(object);

            const basePointLight = new THREE.PointLight(0xffee88, 3, 6, 0.4);
            basePointLight.castShadow = true;
            basePointLight.position.set(-0, 0, -1.2);
            // basePointLight.rotation.x = Math.PI;

            var bulbMat = new THREE.MeshStandardMaterial({
                emissive: 0xffffee,
                emissiveIntensity: 1,
                color: 0x000000
            });

            var bulbGeometry = new THREE.SphereBufferGeometry(0.02, 16, 8);
            basePointLight.add( new THREE.Mesh( bulbGeometry, bulbMat ) );


            lamp.add(basePointLight);
            this.wallLamp = lamp;
        }.bind(this));
    },

    __loadObjectOBJ__: function (texturesPAth, materialFile, ObjectFile) {

    },

    __loadObjectFBX__: function (texturesPAth, modelFile, assignModelCallback) {
        var loader = new THREE.FBXLoader();
        loader.setResourcePath(texturesPAth)
        loader.load( modelFile, function ( object ){
            this.__prepareAndPassLoadedOject__(object, assignModelCallback);
        }.bind(this));
    },

    __loadObject3DS__: function (resPath, modelFile, assignModelCallback) {
        var loader = new THREE.TDSLoader();
        loader.setResourcePath(resPath);
        loader.load(modelFile, function (object, materials) {
            this.__prepareAndPassLoadedOject__(object, assignModelCallback);
        }.bind(this));

    },

    __prepareAndPassLoadedOject__: function(object, assignModelCallback){
        object.traverse(function (child) {
            child.receiveShadow = true;
            child.castShadow = true;
        });
        object.receiveShadow = true;
        object.castShadow = true;
        assignModelCallback(object);
        this.loadProgressCallback(object);
        this.__nextLoad__();
    },

    //вызовем следующий метод загрузки, если таковой есть
    __nextLoad__: function () {
        if (this.loadMethodsList.length > 0) {
            var loadMethod = this.loadMethodsList.shift().bind(this);
            loadMethod();
        }
    },

}