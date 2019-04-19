GAME.ArmyModelsLibrary = function (anisotropy, loadProgressCallback) {
    this.anisotropy = anisotropy;
    this.loadProgressCallback = loadProgressCallback;
    this.loadMethodsList = [];

    this.loadMethodsList.push(this.__loadSkyMaterial__);
    this.loadMethodsList.push(this.__loadGroundMaterial__);
    this.loadMethodsList.push(this.__loadGroundNormalMaterial__);

    this.loadMethodsList.push(this.__loadWallMountedTorch__);
    this.loadMethodsList.push(this.__loadArbor__);
    this.loadMethodsList.push(this.__loadLargeArbor__);
    this.loadMethodsList.push(this.__loadWell_1__);
    this.loadMethodsList.push(this.__loadChair__);


    this.arbor = undefined;
    this.largeArbor = undefined;
    this.well_1 = undefined;
    this.trees = [];
    this.wallLamp = undefined;
    this.wallMountedTorch = undefined;

    this.buildingsModelFilesPath = "models/buildings/";
    this.interriorModelFilesPath = "models/interior/";

    this.materials = {
        skyMaterial: new THREE.MeshBasicMaterial({ color: 0x666666, emissive: 0x888888, emissiveIntensity: 1, side: THREE.BackSide, }),
        groundMaterial: new THREE.MeshPhongMaterial({ color: 0xffffff }),
    };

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
            var finalObject = new THREE.Group();

            object.scale.set(0.02, 0.02, 0.008);
            object.rotation.x = -Math.PI / 2;
            finalObject.add(object);

            var basePointLight = new THREE.PointLight(0xffaa66, 0.8, 6, 1.0);
            basePointLight.castShadow = true;
            basePointLight.position.set(0, 0.8, -0);
            finalObject.add(basePointLight);


            var torch = this.wallMountedTorch.clone();
            torch.position.set(-1.7, 0.2, 3.1);
            torch.rotation.y = -Math.PI / 2;
            finalObject.add(torch);

            var torch = this.wallMountedTorch.clone();
            torch.position.set(1.7, 0.4, 3.1);
            torch.rotation.y = Math.PI / 2;
            finalObject.add(torch);

            var torch = this.wallMountedTorch.clone();
            torch.position.set(1.7, 0.4, -4);
            torch.rotation.y = Math.PI / 2;
            finalObject.add(torch);

            var torch = this.wallMountedTorch.clone();
            torch.position.set(-1.7, 0.4, -4);
            torch.rotation.y = -Math.PI / 2;
            finalObject.add(torch);

            this.largeArbor = finalObject;
        }.bind(this));
    },

    __loadChair__: function () {
        this.__loadObject3DS__(this.buildingsModelFilesPath, this.buildingsModelFilesPath + "barstool Venus.3DS", function (object) {
            this.chair = object;
        }.bind(this));
    },

    __loadWallMountedTorch__: function () {
        this.__loadObject3DS__(this.interriorModelFilesPath + "wallMountedTorch/", this.interriorModelFilesPath + "wallMountedTorch/Wall mounted torch.3ds", function (object) {
            var finalObject = new THREE.Group();

            object.scale.set(0.03, 0.03, 0.03);
            // object.rotation.z = -Math.PI / 2;
            finalObject.add(object);

            basePointLight = new THREE.PointLight(0xffaa66, 2, 5, 0.4);
            basePointLight.castShadow = true;
            basePointLight.position.set(0.0, 0.15, -0.07);
            finalObject.add(basePointLight);

            var bulbMat = new THREE.MeshStandardMaterial({
                emissive: 0xffaa66,
                emissiveIntensity: 4,
                color: 0x000000
            });
            var bulbGeometry = new THREE.SphereBufferGeometry(0.03, 16, 8);
            basePointLight.add(new THREE.Mesh(bulbGeometry, bulbMat));
            // finalObject.add(basePointLight);

            this.wallMountedTorch = finalObject;
        }.bind(this));
    },

    __loadSkyMaterial__: function () {
        this.__LoadTexture__("models/textures/sky/sky4096.jpg", function (texture) {
            this.materials.skyMaterial.map = texture;
        }.bind(this));

    },

    __loadGroundMaterial__: function () {
        this.__LoadTexture__("models/textures/grass/grasslight-big.jpg", function (texture) {
            texture.center.set(0.5, 0.5);
            this.materials.groundMaterial.map = texture;
        }.bind(this));

    },

    __loadGroundNormalMaterial__: function () {
        this.__LoadTexture__("models/textures/grass/grasslight-big-nm.jpg", function (texture) {
            texture.center.set(0.5, 0.5);
            this.materials.groundMaterial.bumpMap = texture;
            this.materials.groundMaterial.bumpScale = 36;
        }.bind(this));

    },

//================================================
//================================================
//================================================

    __loadObjectOBJ__: function (texturesPAth, materialFile, ObjectFile) {

    },

    __loadObjectFBX__: function (texturesPAth, modelFile, assignModelCallback) {
        var loader = new THREE.FBXLoader();
        loader.setResourcePath(texturesPAth)
        loader.load(modelFile, function (object) {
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

    __LoadTexture__: function (textureFileName, assignTextureCallback) {
        new THREE.ImageLoader()
            .load(textureFileName, function (image) {
                var texture = new THREE.CanvasTexture(image);
                texture.anisotropy = this.anisotropy;
                assignTextureCallback(texture);
                this.loadProgressCallback(texture);
                this.__nextLoad__();
            }.bind(this));
    },

    __prepareAndPassLoadedOject__: function (object, assignModelCallback) {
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

