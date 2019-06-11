/**
 * Объкт воина на карте
 * @constructor
 */

GAME.ArenaWarriorObject = function (playerMetadata, warriorMetadata) {
    this.playerMetadata = playerMetadata;
    this.warriorMetadata = warriorMetadata;

    warriorMetadata.warriorObject = this;

    this.__visible__ = false;
    this.__disposed__ = false;
    // признак подсвеченности
    this.__highLighted__ = false;

    this.classMetadata = GAME.gameMetadata.findWarriorBaseClassByName(warriorMetadata.warriorBaseClass);
    this.object3D = GAME.gameMetadata.createWarriorObject3DByWarriorClassName(warriorMetadata.warriorBaseClass);

    this.billboardObject3D = new THREE.Group();

    this.wayController = new GAME.WayController();
    this.object3DPositionEmulator = new GAME.ArenaWarriorObject3D(this);

};

GAME.ArenaWarriorObject.prototype = {
    constructor: GAME.ArenaWarriorObject,

    /**
     * анимация различных эффектов и передвижение воина
     */
    animate: function () {
        // работа контроллера перемещения
        this.wayController.animate();
    },
    //===============================================================================

    /**
     * Удалить объект воина со сцены
     */
    dispose: function () {
        if (!this.__disposed__) {
            this.__removeFromScene__();

            this.object3D.traverse(function (child) {
                if (child.material) {
                    child.material.dispose();
                }
                if (child.geometry) {
                    child.geometry.dispose();
                }
            }.bind(this));

            this.__disposed__ = true;
        }
    },
    //===============================================================================

    /**
     * Удалить объект воина со сцены
     */
    __removeFromScene__: function () {
        if (this.__visible__ && !this.__disposed__) {
            GAME.scene.remove(this.object3D);
            GAME.scene.remove(this.billboardObject3D);
            this.__visible__ = false;
        }
    },
    //===============================================================================

    /**
     * Вставить воина в сцену
     */
    __appendToScene__: function () {
        if (!this.__visible__ && !this.__disposed__) {
            const coords = GAME.arena.translateGameCoordsToMap(this.warriorMetadata.coords);
            this.object3DPositionEmulator.position.set(coords.x, coords.y, coords.z);
            // this.billboardObject3D.position.set(coords.x, coords.y + 0.00001, coords.z);
            GAME.scene.add(this.object3D);
            GAME.scene.add(this.billboardObject3D);
            this.__visible__ = true;
        }

    },
    //===============================================================================

    set visible(value) {
        if (value) {
            this.__appendToScene__();
        } else {
            this.__removeFromScene__();
        }
    },
    //===============================================================================

    get visible() {
        return this.__visible__;
    },
    //===============================================================================

    set highLighted(value) {
        if (this.__highLighted__ != value) {

            var emissiveIntensity = 1;
            var emissiveR = 0;
            var emissiveG = 0;
            var emissiveB = 0;

            if (value) {
                if (GAME.arena.user == this.playerMetadata.userName){
                    emissiveG = 0x03;
                    emissiveB = 0x03;
                } else {
                    emissiveR = 0x04;
                }
                emissiveIntensity = 0.1;
            }
            GAME.Utils.highLightObject(this.object3D, emissiveR, emissiveG, emissiveB, emissiveIntensity);

            this.__highLighted__ = value;
        }
    },
    //===============================================================================

    get highLighted() {
        return this.__highLighted__;
    },
    //===============================================================================
};