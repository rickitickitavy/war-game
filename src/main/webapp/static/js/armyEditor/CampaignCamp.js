/**
 * Класс лагеря отряда
 * @param scene
 * @constructor
 */
GAME.CampaignCamp = function(scene, flowCamera, guiFormManager, modelsLibrary, gameMetadata, apiRestClient){
    this.scene = scene;
    this.flowCamera = flowCamera;
    this.guiFormManager = guiFormManager;
    this.modelsLibrary = modelsLibrary;
    this.gameMetadata = gameMetadata;
    this.apiRestClient = apiRestClient;

    this.object3D = new THREE.Group();

    this.fireChaneSpeed = 0.3;
    this.fireChangeStepValue = 0;
    this.fireChangeStepsCount = 1;

    this.firePane = undefined;
    this.fireLight = undefined;
    this.fire = this.__createFire__();


    /**
     * Слоты расположения нанятых в отряд воинов вокруг костра
     * @type {Array}
     */
    var center = new THREE.Vector3(0, 0, 0);
    this.warriorSlots = [];
    this.__generateWarriorSlots__(center, 3, - 5 * Math.PI / 8, 5 * Math.PI / 8, 6);
    this.__generateWarriorSlots__(center, 3.6, -9 * Math.PI / 16, 9 * Math.PI / 16, 11);

    // заполним первично загруженные данные
    this.__initialFillWarriorsSlots__();
};

GAME.CampaignCamp.prototype = {
    constructor: GAME.CampainCamp,

    /**
     * Создает мерцание огня, смещение теней от огня и пр. Вызывается перед рендерингом сцены
     */
    animate: function(){
        this.fireLight.intensity += this.fireChangeStepValue;
        this.firePane.speed = 950 * this.flowCamera.avgRateCoef;
        if (--this.fireChangeStepsCount == 0) {
            // пора выбрать новую яркость
            var newIntencity = 6 + Math.random() * 3.0;
            var delta = newIntencity - this.fireLight.intensity;
            this.fireChangeStepsCount = (Math.floor(Math.abs(delta) * this.flowCamera.avgRateCoef / (this.fireChaneSpeed * (0.6 + Math.random() * 0.8)))) + 1;
            this.fireChangeStepValue = delta / this.fireChangeStepsCount;
        }

        this.__animateReservedSlots__();
    },
    //========================================================================================

    /**
     * Найти свободный слот для размещения нового героя
     */
    findFreeWarriorSlot: function(){
        var index = 0;
        while (index < this.warriorSlots.length){
            if (!this.warriorSlots[index].isBusy) {
                return index;
            }
            index++;
        }
        return null;
    },
    //====================================================================================

    /**
     * Зарезервировать слот у костра отряда для воина. Воин создастся прозрачным
     */
    reserveWarriorSlot: function(heroMetadata){
        var index = this.findFreeWarriorSlot();
        if (index){
            this.warriorSlots[index].reserve(heroMetadata);
        }
        return this.warriorSlots[index];
    },
    //====================================================================================

    __animateReservedSlots__: function(){
        this.warriorSlots.forEach(function(warriorSlot){
            if (warriorSlot.isReserved){
                warriorSlot.object3D.rotation.z -= 0.1 / this.flowCamera.avgRateCoef
            }
        }.bind(this));
    },
    //====================================================================================

    __createFire__: function(){
        var firePlace = new THREE.Group();
        var plane = new THREE.PlaneBufferGeometry( 3, 5 );
        var fire = new THREE.Fire( plane, {
            textureWidth: 512,
            textureHeight: 1024,
            debug: false
        } );
        this.firePane = fire;

        fire.addSource( 0.45, 0.1, 0.1, 0.5, 0.0, 1.0 );
        fire.addSource( 0.55, 0.12, 0.1, 0.5, 0.0, 1.0 );
        fire.addSource( 0.65, 0.1, 0.1, 0.5, 0.0, 1.0 );
        fire.drag = 0;
        fire.swirl = 29.16;
        fire.speed = 950;
        fire.burnRate = 1.61;
        fire.colorBias = 0.88;
        fire.color1.set(0xffffff);
        fire.color2.set(0xffa000);
        fire.color3.set(0x404040);
        fire.position.set(0, 1.3, 0);
        this.scene.add( fire );
        firePlace.add(fire);
        this.object3D.add(firePlace);

        this.fireLight = new THREE.PointLight(0xff6600, 4, 17, 1.0);
        this.fireLight.position.set(0, 1, 0);
        this.fireLight.castShadow = true;

        firePlace.add(this.fireLight);
        this.__createWoods__(firePlace);

        return firePlace;
    },
    //====================================================================================

    __createWoods__: function(object){

        var createWood = function(){
            var wood = this.modelsLibrary.wood.clone();
            wood.castShadow = false;
            wood.receiveShadow = false;
            return wood;
        }.bind(this);

        var wood = createWood();
        wood.position.set(0.2, 0, 0);
        wood.rotation.y = Math.PI / 18;
        object.add(wood);

        wood = createWood();
        wood.rotation.y = - Math.PI / 10;
        wood.position.set(-0.2, 0, 0);
        object.add(wood);

        wood = createWood();
        wood.position.set(0, 0, 0);
        object.add(wood);

        wood = createWood();
        wood.rotation.y = Math.PI / 10;
        wood.position.set(-0.2, 0, -0.4);
        object.add(wood);

        wood = createWood();
        wood.rotation.y = Math.PI / 3;
        wood.position.set(-0.2, 0, -0.25);
        object.add(wood);

        wood = createWood();
        wood.rotation.y = - Math.PI / 3;
        wood.position.set(0.45, 0, -0.2);
        object.add(wood);

        wood = createWood();
        wood.position.set(0.5, 0.2, 0.2);
        // wood.rotation.set(0, - Math.PI / 2.1, 1);
        wood.rotation.x = Math.PI / 6;
        wood.rotation.y = Math.PI / 3;
        wood.rotation.z = Math.PI / 6;
        object.add(wood);

        wood = createWood();
        wood.position.set(-0.3, 0.2, 0.2);
        // wood.rotation.set(0, - Math.PI / 2.1, 1);
        wood.rotation.x = - 7 * Math.PI / 4;
        wood.rotation.y = - Math.PI / 3 ;
        wood.rotation.z = - 3 * Math.PI / 2;
        object.add(wood);
    },
    //====================================================================================

    /**
     * Стартовое заполнение слотов нанятых героев. Выполняется на основе данных, зачитанных
     * при входе в режим редактирования отряда
     * @private
     */
    __initialFillWarriorsSlots__: function(){
        var slotIndex = 0;
         this.gameMetadata.playerHeroes.forEach(function(playerHero){
             this.warriorSlots[slotIndex++].warriorMetadata = playerHero;
         }.bind(this));

         this.reserveWarriorSlot(this.gameMetadata.playerHeroes[0]);
    },
    //====================================================================================

    /**
     * генерирует координаты слота нанятого героя вокруг костра и создает слот. С начального
     * угла до конечного ПО ЧАСОВОЙ СТРЕЛКЕ
     * Нулевой угол - направлен на 12 часов
     * @param center   Vector2
     * @param radius     float
     * @param startAngle  float  rad
     * @param endAngle     float rad
     * @param placesCount  int
     * @private
     */
    __generateWarriorSlots__: function(center, radius, startAngle, endAngle, placesCount){
        if (Math.abs(startAngle) > Math.PI * 17 / 18){
            console.error("absolute value of startAngle must be between - 17 Pi /18 and 18 Pi / 18");
            return;
        }
        if (Math.abs(endAngle) > Math.PI * 17 / 18){
            console.error("absolute value of endAngle must be between - 17 Pi /18 and 18 Pi / 18");
            return;
        }
        if (placesCount < 2){
            console.error("placesCount must be crater than 2");
            return;
        }
        var arc = endAngle - startAngle;
        var stepAngle = arc / (placesCount - 1);

        while (placesCount-- > 0) {
            var slotPosition = new THREE.Vector3(center.x + radius * Math.sin(startAngle)
                , center.y +  0
                , center.z - radius * Math.cos(startAngle));

            var warriorSlot = new GAME.CampWarriorSlot(slotPosition, - startAngle, this.gameMetadata, this.modelsLibrary, this);
            this.warriorSlots.push(warriorSlot);

            startAngle += stepAngle;
        }
    }
    //====================================================================================
};