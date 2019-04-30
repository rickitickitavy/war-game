/**
 * Слот вокруг костра для нанятого героя.
 * @param position
 * @param angle    - Угол поворота от костра
 * @param gameMetadata
 * @param warriorId
 * @constructor
 */
GAME.CampWarriorSlot = function (position, angle, gameMetadata, modelsLibrary, campaignCamp, warriorId) {

    this.campaignCamp = campaignCamp;

    this.gameMetadata = gameMetadata;
    if (!gameMetadata) {
        console.error("gameMetadata can't be undefined");
    }

    /**
     * Данные класса воина
     * @type {undefined}
     */
    this.warriorsBaseClassMetadata = null;

    /**
     * Позиция относительно центра лагеря
     */
    this.position = position;

    /**
     * Угол поворота от костра
     */
    this.angle = angle;

    /**
     * Модели и текстуры
     */
    this.modelsLibrary = modelsLibrary;

    this.thisWarriorMetadata = null;

    this.warriorId = warriorId;

    /**
     * Занятость слота
     * @type {boolean}
     */
    this.isBusy = false;
    this.isReserved = false;

    /**
     * Тут хранится метаданные, прикопанные при резервировании слота
     * @type {null}
     */
    this.savedHeroMetadata = null;

    /**
     * фигура воина, стоящего на ЭТОМ слоте
     * @type {undefined}
     */
    this.object3D = null;
};

GAME.CampWarriorSlot.prototype = {
    constructor: GAME.CampWarriorSlot,

    /**
     * Зарезервировать слот для появления на нем нанятого кв отряд героя
     * @param heroMetadata
     */
    reserve: function(heroMetadata){
        this.isBusy = true;
        this.isReserved = true;
        this.savedHeroMetadata = heroMetadata;

        var geo = new THREE.PlaneBufferGeometry(1, 1, 1, 1);
        var mat = new THREE.MeshPhongMaterial({
            map: this.modelsLibrary.textures.portals[1], transparent: true
            , emissiveMap: this.modelsLibrary.textures.portals[1].clone()
            , emissive: 0xffffff
            , emissiveIntensity: 1
        });
        this.object3D = new THREE.Mesh(geo, mat);

        this.object3D.rotation.set(-Math.PI / 2, 0, 0);
        this.object3D.position.set(this.position.x
            , this.position.y + 0.01
            , this.position.z);

        this.campaignCamp.object3D.add(this.object3D);
    },
    //============================================================================

    /**
     * Подтвердить резер. При этом исчезнет знак портала и появится фигура героя
     * @param heroMetadata
     */
    commitReserve: function(){
        if (!this.isReserved){
            console.error("CampWarriorSlot has not been reserved! Committing unsupported!");
            return;
        }
        this.isBusy = true;
        this.__disposeReservedObject__();

        this.heroMetadata = this.savedHeroMetadata;
    },
    //============================================================================

    set warriorMetadata(heroMetadata) {
        this.thisWarriorMetadata = heroMetadata;
        if (heroMetadata === null || !heroMetadata) {
            // удалить героя со слота
            this.warriorsBaseClassMetadata = null;
            this.object3D.dispose();
            this.isBusy = false;
        } else {
            // Найдем базовую модель воина
            this.warriorsBaseClassMetadata = this.gameMetadata.findWarriorBaseClassByName(heroMetadata.baseClassName);

            this.object3D = this.warriorsBaseClassMetadata.models.baseView.clone();
            this.object3D.traverse(function (child) {
                if (child.material) {
                    child.material = child.material.clone();
                }
            }.bind(this));

            this.object3D.position.set(this.position.x
                , this.position.y + this.warriorsBaseClassMetadata.graphicsInfo.baseViewModel.floorLevel
                , this.position.z);

            this.object3D.scale.x = this.warriorsBaseClassMetadata.graphicsInfo.baseViewModel.scale;
            this.object3D.scale.y = this.warriorsBaseClassMetadata.graphicsInfo.baseViewModel.scale;
            this.object3D.scale.z = this.warriorsBaseClassMetadata.graphicsInfo.baseViewModel.scale;

            this.object3D.rotation.y = this.angle;

            this.campaignCamp.object3D.add(this.object3D);

            this.isBusy = true;
        }

    },
    //============================================================================

    /**
     * Удалить со сцены объект, резервирующий место нанятого героя
     * @private
     */
    __disposeReservedObject__: function(){
        if (this.isReserved){
            this.isReserved = false;
            this.campaignCamp.object3D.remove(this.object3D);
            this.object3D.material.emissiveMap.dispose();
            this.object3D.geometry.dispose();
            this.object3D.material.dispose();
            this.object3D.dispose();
        }
    },
    //============================================================================

    /**
     * Удалить со сцены объект, резервирующий место нанятого героя
     * @private
     */
    __disposeHeroObject__: function(){
        if (this.isReserved){
            this.isReserved = false;
            this.campaignCamp.object3D.remove(this.object3D);
            this.object3D.material.emissiveMap.dispose();
            this.object3D.geometry.dispose();
            this.object3D.material.dispose();
            this.object3D.dispose();
        }
    },
    //============================================================================

    get warriorMetadata() {
        return this.thisWarriorMetadata;
    },

};
