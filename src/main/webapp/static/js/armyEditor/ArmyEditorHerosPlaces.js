GAME.ArmyHeroPlaces = function (scene, flowCamera, armyModelsLibrary, gameMetadata, mercenaryArbor) {
    this.scene = scene;
    this.flowCamera = flowCamera;
    this.armyModelsLibrary = armyModelsLibrary;
    this.gameMetadata = gameMetadata;
    this.mercenaryArbor = mercenaryArbor;

    this.oldMouseCoords = new THREE.Vector2(0, 0);
    this.rayCaster = new THREE.Raycaster();
    this.priorHoveredStoneIndex = -1;

    this.highLightSpotIntencity = 4;


    // места расположения героев для найма
    this.stones = [];

    this.stoneCoordinates = [
        new THREE.Vector3(-3, -1.16, 2),
        new THREE.Vector3(-2.8, -1.16, -1),
        new THREE.Vector3(-3, -1.16, -4),
        new THREE.Vector3(-0.7, -1.16, 2.8),
        new THREE.Vector3(0.7, -1.16, 3.1),
        new THREE.Vector3(3, -1.16, 2),
        new THREE.Vector3(3, -1.16, -1),
    ];

    this.__setStones__();

    this.highLightSpot = this.__createSpotLight__();
    this.highLightSpot.position.set(this.stones[0].object3D.position.x, 1.35, this.stones[0].object3D.position.z + 0.3);
    this.highLightSpot.target = this.stones[0].object3D;
    this.highLightSpot.target.updateMatrixWorld();
    this.highLightSpot.intensity = 0.001;
    this.mercenaryArbor.add(this.highLightSpot);

};

GAME.ArmyHeroPlaces.prototype = {
    constructor: GAME.ArmyHeroPlaces,

    __setStones__: function () {
        this.stoneCoordinates.forEach(function (position) {
            var stone = new GAME.HeroStone(position.x, position.y, position.z);
            this.stones.push(stone);
            this.mercenaryArbor.add(stone.object3D);
        }.bind(this))
    },


    __createSpotLight__: function () {
        var spotLight = new THREE.SpotLight(0xffffff, 4, 50, Math.PI / 6, 0.65, 1.0);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize.width = 512;
        spotLight.shadow.mapSize.height = 512;
        spotLight.shadow.camera.near = 1;
        spotLight.shadow.camera.far = 5;
        return spotLight;
    },

    /**
     * Выполняет подсветку для переданного режима посветки
     * @param postamentIndex
     * @param hovered
     * @private
     */
    highLightStone: function (stoneIndex, highlighted) {
        const stone = this.stones[stoneIndex];

        if (highlighted) {
            this.highLightSpot.position.set(stone.object3D.position.x
                , stone.object3D.position.y + 1.35
                , stone.object3D.position.z);
            this.highLightSpot.target = stone.object3D;
            this.highLightSpot.intensity = this.highLightSpotIntencity;
        } else {
            this.highLightSpot.intensity = 0.0001;
        }
    },
//===================================================================================

    /**
     * метод должен вызываться из рендера. Подсвечивает активные объекты на сцене
     * @param mouseCoords
     */
    detectSelections: function () {
        if (this.oldMouseCoords.x != this.flowCamera.mousePosition.x
            || this.oldMouseCoords.y != this.flowCamera.mousePosition.y
            || this.flowCamera.isMoving) {

            this.rayCaster.setFromCamera(this.flowCamera.mousePosition, this.flowCamera.camera);

            var newHoveredPostamentIndex = -1;
            for (var index = 0; index < this.stones.length; index++) {
                var objects = [this.stones[index].stone];
                if (this.stones[index].heroObject != undefined) {
                    objects.push(this.stones[index].heroObject);
                }
                var intersects = this.rayCaster.intersectObjects(objects, true);
                if (intersects.length > 0) {
                    newHoveredPostamentIndex = index;
                    break;
                }
            }

            // если новый результат не равен предыдущему, то надо менять подсветку
            if (newHoveredPostamentIndex != this.priorHoveredStoneIndex) {
                if (this.priorHoveredStoneIndex != -1) {
                    this.highLightStone(this.priorHoveredStoneIndex, false);
                }
                if (newHoveredPostamentIndex != -1) {
                    this.highLightStone(newHoveredPostamentIndex, true);
                }
                this.priorHoveredStoneIndex = newHoveredPostamentIndex;
            }
            this.oldMouseCoords.x = this.flowCamera.mousePosition.x;
            this.oldMouseCoords.y = this.flowCamera.mousePosition.y;
        }
    }
//===================================================================================


};
