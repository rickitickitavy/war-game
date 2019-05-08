/**
 * Форма экипировки героев в отряде
 *
 * @param guiFormManager
 * @param armyModelsLibrary
 * @param apiRestClient
 * @param campaignCamp
 * @constructor
 */
GAME.EquipWarriorForm = function () {
    GAME.equipWarriorForm = this;

    this.onCloseListener = null;

    this.rayCaster = GAME.flowCamera.rayCaster;

    this.warriorMetadata = null;

    this.form = new GAME.GuiForm(-2, 1.0, 1.5, 2, false);

    this.labelWarriorName = null;
    this.buttonEditWarriorName = null;
    this.labelClassName = null;

    /**
     * вооружение на форме выбора
     * @type {{selectedIndex: number, items: Array}}
     */
    this.formWeapons = new GAME.CORE.ItemsGroup();
    this.formArtifacts = new GAME.CORE.ItemsGroup();

    this.warriorEquipments = new GAME.CORE.ItemsGroup();
    this.warriorArtifacts = new GAME.CORE.ItemsGroup();

    /**
     * Различные группы предметов, используемые формой
     * @type {[null,null,null,null]}
     */
    this.items = [this.formWeapons
        , this.formArtifacts
        , this.warriorEquipments
        , this.warriorArtifacts
        ,];

    this.itemTransparentLayerMaterial = new THREE.MeshPhongMaterial({color: 0x000000, transparent: true, opacity: 0});

    this.form.opacity = 1;
    this.__prepareForm__();

    GAME.flowCamera.mouseMoveEventListeners.push(this.__mouseMoveEventListener__.bind(this));
    GAME.flowCamera.mouseDownEventListeners.push(this.__mouseDownEventListener__.bind(this));
    GAME.flowCamera.mouseUpEventListeners.push(this.__mouseUpEventListener__.bind(this));

    /**
     * код группы взятого предмета (из this.items)
     * @type {number}
     */
    this.takenStuffGroupIndex = -1;

    /**
     * код взятого предмета в группе
     * @type {number}
     */
    this.takenStuffIndex = -1;


    this.tempVector3 = new THREE.Vector3();
    this.tempVector3_2 = new THREE.Vector3();
};

GAME.EquipWarriorForm.prototype = {
    constructor: GAME.EquipWarriorForm,

    show: function (warriorMetadata) {
        this.warriorMetadata = warriorMetadata;
        this.__fillForm__();
        this.form.show();
    },
    //=========================================================================

    /**
     * Заполняет форму данными экипировки воина
     * @private
     */
    __fillForm__: function () {
        this.labelWarriorName.text = this.warriorMetadata.title;
    },
    //=========================================================================

    /**
     * закрывание этой формы
     * @private
     */
    __closeForm__: function () {
        this.form.hide();
        GAME.flowCamera.enabled = true;
        if (this.onCloseListener){
            this.onCloseListener();
        }
    },
    //=========================================================================

    /**
     * Сохранения сделанных изменений в экипировках
     * @private
     */
    __saveEquipments__: function () {
        this.__closeForm__();
    },
    //=========================================================================

    /**
     * Нажатие на кнопку НАНЯТЬ
     * @private
     */
    __createButtonClose__: function () {
        var button = this.form.createButton(0.9, -1.8, 0.15, 0.15
            , GAME.modelsLibrary.materials.guiCancelButtonMaterial
            , this.__closeForm__.bind(this));
        return button;
    },
    //==========================================================================

    /**
     * Нажатие на кнопку Сохранить
     * @private
     */
    __createButtonOk__: function () {
        var button = this.form.createButton(0.5, -1.8, 0.15, 0.15
            , GAME.modelsLibrary.materials.guiOkButtonMaterial
            , this.__saveEquipments__.bind(this));
        return button;
    },
    //=================================================================================================================

    __createButtonEditName__: function () {
        return this.form.createButton(1.3, -0.04, 0.09, 0.09, GAME.modelsLibrary.materials.guiEditButtonMaterial
            , function () {
                this.form.prompt("Переименование героя", "Введите новое имя героя", this.warriorMetadata.title, null,
                    function (form, newName) {
                        // Проверить на повтор имени
                        GAME.apiRestClient.findPlayerHero(newName, function (newName, response) {
                            if (response.result === "") {
                                this.warriorMetadata.title = newName;
                                this.labelWarriorName.text = newName;
                                this.warriorMetadata.needRename = true;
                                this.form.update(false);
                            } else {
                                // уже есть герой с такимименем
                                this.form.showMessage("Переименование героя", "В вашем отряде уже есть герой с именем " + newName);
                            }
                        }.bind(this, newName));
                    }.bind(this));
            }.bind(this));
    },
    //=================================================================================================================

    /**
     * Заполняет форму элементами для редактирования вариантов экипировки воина
     * @private
     */
    __prepareForm__: function () {
        var img = this.form.createImage(8, 8, 752, 1008, GAME.modelsLibrary.images.stones[0], 0, 0, 756, 1024);
        this.form.createImage(800, 0, 1280, 374, GAME.modelsLibrary.images.stones[0], 0, 0, 1280, 374);

        this.form.createText(35, 60, 180, 40, "Воин", 45, "#ffffff");
        this.labelWarriorName = this.form.createText(140, 60, 400, 40, "Имя воина", 45, "#ffff00");

        this.buttonEditWarriorName = this.__createButtonEditName__();
        this.__createButtonClose__();
        this.__createButtonOk__();

        this.__prepareWeaponsGrid__();
    },
    //=========================================================================

    /**
     * Содает копию объекта предмета для использования. Так же создает невидимый слой
     * @param metadata
     * @private
     */
    __createStuffCopyFromMetadata__: function(metadata, scaleFactor, z){
        var obj = new THREE.Group();
        var stuff = metadata.models.baseView.clone();
        stuff.scale.set(scaleFactor, scaleFactor, scaleFactor);
        stuff.position.set(metadata.graphicsInfo.baseViewModel.center.x * scaleFactor
            , metadata.graphicsInfo.baseViewModel.center.y * scaleFactor
            , z);
        obj.add(stuff);

        var objSize = new THREE.Box3().setFromObject(obj).getSize();
        var layerGeo = new THREE.PlaneBufferGeometry(objSize.x, objSize.y, 1, 1);
        var layer = new THREE.Mesh(layerGeo, this.itemTransparentLayerMaterial);
        obj.add(layer);
        layer.position.set(0, 0, z);

        obj.rotation.set(-0.2, 0.4, 0.2);
        return obj;

    },
    //=========================================================================


    /**
     * Размещает сетку из оружия
     * @private
     */
    __prepareWeaponsGrid__: function () {
        var startXPosition = -0.45;
        var startYPosition = 0;
        var maxXPos = 5;
        var xPos = 0;
        var yPos = 0;
        var xStep = 0.06;
        var yStep = 0.2;
        var scaleFactor = 0.07;

        var updatePos = function () {
            xPos++;
            if (xPos > maxXPos) {
                xPos = 0;
                yPos++;
            }
        }.bind(this);

        GAME.gameMetadata.weaponClasses.forEach(function (weaponClass) {
            if (weaponClass.models.baseView) {
                var obj = this.__createStuffCopyFromMetadata__(weaponClass, scaleFactor, 0);
                this.form.object3D.add(obj);
                obj.position.set(startXPosition + xPos * xStep
                    , startYPosition + yPos * yStep
                    , -0.99);
                updatePos();
                this.formWeapons.addModelObject(obj, weaponClass);

                var line = new THREE.CylinderBufferGeometry(0.001, 0.001, 3, 3, 1);
                var mat = new THREE.MeshBasicMaterial({color: 0x000000});
                var lineMesh = new THREE.Mesh(line, mat);
                lineMesh.rotation.z = Math.PI / 2;
                lineMesh.position.set(-0.25, startYPosition, -0.99);
                // this.form.object3D.add(lineMesh);

            }
        }.bind(this));
    },
    //=========================================================================

    /**
     * Проверка массива объектов на предмет нахождения одного из них под указателем мыши
     * @param itemsToCheck
     * @private
     */
    __checkArrayForSelections__: function (itemsToCheck, mousePosition) {
        this.rayCaster.setFromCamera(mousePosition, GAME.flowCamera.camera);

        for (var index = 0; index < itemsToCheck.length; index++) {
            var objects = [itemsToCheck[index].object3D];
            var intersects = this.rayCaster.intersectObjects(objects, true);
            if (intersects.length > 0) {
                return index;
            }
        }
        return -1;
    },
    //=========================================================================

    /**
     * Находит предметы, под мышью
     * @private
     */
    __detectSelections__: function (mousePosition) {
        if (this.form.visible) {
            for (var index = 0; index < this.items.length; index++) {
                var selectedItemIndex = this.__checkArrayForSelections__(this.items[index].modelObjects, mousePosition);
                if (this.items[index].setSelectedIndex(selectedItemIndex) && selectedItemIndex >= 0) {
                    // отметка сместилась на эту группу или на ЭТОЙ группе. В любом случае уберем ее со всех осталных
                    for (var clearIndex = 0; clearIndex < this.items.length; clearIndex++) {
                        if (clearIndex != index) {
                            this.items[clearIndex].setSelectedIndex(-1);
                        }
                    }
                }
                // если в этом наборе есть отмеченный элемент, то можно остальные не проверять
                if (selectedItemIndex >= 0) {
                    return
                }
            }
        }
    },
    //=========================================================================

    /**
     * Преобразует координату мыши в трехмерную координату мира
     * @param z -- координата глубина для которой подбераются X м Y
     */
    __getMouseFormCoordinates__: function (mousePosition, z) {
        this.tempVector3.set(
            mousePosition.x,
            mousePosition.y,
            z );
        this.tempVector3.unproject( GAME.flowCamera.camera );
        this.tempVector3.sub( GAME.flowCamera.camera.position ).normalize();

        this.tempVector3.y -= Math.sin(GAME.flowCamera.camera.rotation.x);
        this.tempVector3.x -= Math.sin(GAME.flowCamera.camera.rotation.y);
        this.tempVector3.multiplyScalar(z / this.tempVector3.z);
        return this.tempVector3;
    },
    //============================================================================

    __mouseMoveEventListener__: function(mousePosition){
        if (this.takenStuffIndex >= 0) {
            // Есть захваченный предмет. Надо его двигать
            var z = this.items[this.takenStuffGroupIndex].modelObjects[this.takenStuffIndex].object3D.position.z;
            var newCoordinates = this.__getMouseFormCoordinates__(mousePosition, z);
            this.items[this.takenStuffGroupIndex].modelObjects[this.takenStuffIndex].object3D.position.set(newCoordinates.x, newCoordinates.y, z);
            return true;
        } else {
            this.__detectSelections__(mousePosition);
        }
    },
    //=========================================================================

    __mouseDownEventListener__: function (event) {
        if (event.buttons == 1){
            // нажали левую кнопку мыши. Без правой и прочей херни
            // Определим какой предмет взят и взят ли
            for (var stuffGroupIndex = 0; stuffGroupIndex < this.items.length; stuffGroupIndex++){
                if (this.items[stuffGroupIndex].selectedIndex >= 0){
                    // есть предмет в этой группе
                    this.takenStuffGroupIndex = stuffGroupIndex;
                    this.takenStuffIndex = this.items[stuffGroupIndex].selectedIndex;

                    //

                    return true; // ппрервать цепь обработки нажатия кнопки мыши
                }
            }
        }
    },
    //=========================================================================


    __mouseUpEventListener__: function (event) {
        if (event.buttons == 0 && this.takenStuffIndex >= 0){
            // отпустили левую кнопку мыши. и был ранее захвачен предмет
            this.takenStuffGroupIndex = -1;
            this.takenStuffIndex = -1;
        }
    },
    //=========================================================================

    get visible(){
        return this.form.visible;
    },
    //=========================================================================

    set closeListener(value){
        this.onCloseListener = value;
    }
    //=========================================================================

};