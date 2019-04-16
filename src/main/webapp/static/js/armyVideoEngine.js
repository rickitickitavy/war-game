var scene;
var camera;
var renderer;
var controls;
var globalGameMetadata;

var mouse = new THREE.Vector2();
var rayCaster;

var flowCamera;

var postamentsInfo = {
    startX: -6,              // начальная позиция для левого постамента
    stepX: 2.25,             // шаг расстановки постаментов
    count: 6,                // кол-во постаментов

    unselectedSpotAngle:    Math.PI / 12,  // угол раскрыва луча верхнего света для не выделенного постамента
    unselectedSpotIntensity: 1.0,          // яркость луча верхнего света для не выделенного постамента
    hoveredSpotAngle:    Math.PI / 3,  // угол раскрыва луча верхнего света для постамента с наведенной мышью
    hoveredSpotIntensity: 6.0,          // яркость луча верхнего света для для постамента с наведенной мышью

    postaments: [],           // постаменты со светом и, стоящими на них, воинами
    postamentMaterial: null,  // материал для постамента

    underspot1: null,    // прожектор 1
    underspot2: null,    // прожектор 2

    priorHoveredPostamentIndex: -1, // постамент, на который был наведен указатель мыши ранее

};

var preloadDownCounter = 1;

function scene_setup() {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
    // camera = new THREE.OrthographicCamera(20, -20, 10, -10, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        precision: "highp",
        logarithmicDepthBuffer: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = true;
    document.body.appendChild(renderer.domElement);

    window.addEventListener('resize', onWindowResize, false);
    document.addEventListener('mousemove', onDocumentMouseMove, false);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 1.0;
    controls.enableZoom = true;

    stats = new Stats();
    container = document.createElement('div');
    document.body.appendChild(container);
    container.appendChild(stats.dom);

    rayCaster = new THREE.Raycaster();

    var helper = new THREE.GridHelper( 50, 50 );
    helper.position.y = 0;
    helper.material.opacity = 0.25;
    helper.material.transparent = true;
    scene.add( helper );

    flowCamera = new THREE.FlowCamera(camera, new THREE.Vector3(0, 9.4, 14), new THREE.Vector3(0, 0, 0));

}

//-------------------------------------------------------------------------------

function render() {
    requestAnimationFrame(render);
    detectSelections();
    flowCamera.updateCamera(mouse);
    stats.begin();
    renderer.render(scene, camera);
    stats.end();
}

//-------------------------------------------------------------------------------

function setLight() {
    leftLight = new THREE.DirectionalLight(new THREE.Color('hsl(30, 100%, 75%)'), 1.0);
    leftLight.position.set(40, 30, 0);
    leftLight.shadow.mapSize.width = 2048;
    leftLight.shadow.mapSize.height = 2048;
    leftLight.shadow.camera.near = 1;
    leftLight.shadow.camera.far = 300;
    leftLight.castShadow = true;
    leftLight.angle = Math.PI / 2;

    scene.add(leftLight);

    var ambient = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambient);
}

//-------------------------------------------------------------------------------

function createBaseSpootLight() {
    var spotLight = new THREE.SpotLight(0xffffff, 2);
    spotLight.angle = Math.PI / 12;
    spotLight.penumbra = 0.65;
    spotLight.decay = 1.0;
    spotLight.distance = 10;
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 2048;
    spotLight.shadow.mapSize.height = 2048;
    spotLight.shadow.camera.near = 1;
    spotLight.shadow.camera.far = 200;
    return spotLight;
}

//-------------------------------------------------------------------------------

function createPostamentSpootLight(color) {
    var spotLight = new THREE.SpotLight(color, postamentsInfo.unselectedSpotIntensity);
    spotLight.angle = postamentsInfo.unselectedSpotAngle;
    spotLight.penumbra = 0.05;
    spotLight.decay = 1.0;
    spotLight.distance = 10;
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 512;
    spotLight.shadow.mapSize.height = 512;
    spotLight.shadow.camera.near = 1;
    spotLight.shadow.camera.far = 10;
    return spotLight;
}

//-------------------------------------------------------------------------------

function initArmy3DGraphics(gameMetadata) {

    scene_setup();
    setLight();

    window.onresize = onWindowResize;

    // количество загружаемых объектов увеличим на количество базовых классов
    preloadDownCounter += gameMetadata.warriorsBaseClasses.length;

    globalGameMetadata = gameMetadata;

    // Начнем грузить модели для базовых классов
    gameMetadata.warriorsBaseClasses.forEach(warriorBaseClass => {
        if (warriorBaseClass.graphicsInfo != undefined
            && warriorBaseClass.graphicsInfo.baseViewModel != undefined) {
            // загрузка тексуры
            var mtlLoader = new THREE.MTLLoader();
            mtlLoader.setTexturePath('/models/textures/');
            mtlLoader.setPath('/models/mtl/');

            // выбор загрузчика в соответствие с типом модели
            var modelLoader;
            switch (warriorBaseClass.graphicsInfo.baseViewModel.modelType) {
                case "OBJ":
                    modelLoader = new THREE.OBJLoader();

                    break;
                default:
                    modelLoader = null;
            }

            // грузим материал
            mtlLoader.load(warriorBaseClass.graphicsInfo.baseViewModel.materialsFile, function (materials) {
                // загружен материал
                materials.preload();
                modelLoader.setPath('/models/obj/');
                modelLoader.setMaterials(materials);

                // грузим саму модель
                modelLoader.load(warriorBaseClass.graphicsInfo.baseViewModel.modelFile, function (object) {
                    // объект загружен
                    warriorBaseClass.models = {baseView: object};

                    object.castShadow = true;
                    object.receiveShadow = true;
                    // object.children.forEach(child => {
                    //     child.castShadow = true;
                    //     child.receiveShadow = true;
                    // });
                    object.traverse(function (child) {
                        if (child.isMesh) {
                            child.castShadow = true;
                            child.receiveShadow = true;
                        }
                    });
                    preloadDownCounter--;

                    // вызовем метод, который продолжит загрузку интерфейса, если все данные загружены
                    _checkIfAllPreloadsDone();
                });
            });
        } else {
            // модеи для загрузки нету. Просто уменьшим счетчик загрузок
            preloadDownCounter--;
        }

    });

    loadPostamentsTexture();
}

//===================================================================================
function loadPostamentsTexture() {
    new THREE.ImageLoader()
        .load("textures/Rough-Wooden-Plank-Texture.jpg", image => {
            var texture = new THREE.CanvasTexture(image);
            postamentsInfo.postamentMaterial = new THREE.MeshPhongMaterial({map: texture});
            preloadDownCounter--;
            _checkIfAllPreloadsDone();
        })
}

//===================================================================================

/**
 * Проверяет дошел ли до нуля счетчик загрузок и, если да, то вызывает метод дальнейшей инициализации сцены
 */
function _checkIfAllPreloadsDone() {
    if (preloadDownCounter == 0) {
        // все предзагружено
        runArmyEditor();
    }
}

//===================================================================================

/**
 * запуск интерфейса набора героев в армию
 */
function runArmyEditor() {

    createPostaments();
    // highLightPostament(0);

    doSomeThing();

    render();
}

//===================================================================================

function createPostaments() {

    var data2 = 9;

    var t = [1, 2, 3], data2;

    if (data2 == null);

    if (t == null);

    t = [4, 5];

    bulbMat = new THREE.MeshStandardMaterial({
        emissive: 0xffffee,
        emissiveIntensity: 1,
        color: 0x000000
    });

    // postamentsInfo.postamentMaterial.antialias = true;

    object = new THREE.Mesh(new THREE.CylinderBufferGeometry(0.6, 0.8, 0.4, 40, 5), postamentsInfo.postamentMaterial);
    object.rotation.y = Math.PI / 1.8;
    object.castShadow = true;
    object.receiveShadow = true;
    object.position.y = 2.5;
    object.position.z = -1;

    const basePointLight = new THREE.PointLight(0xffee88, 3, 2, 0.4);
    basePointLight.castShadow = true;
    var bulbGeometry = new THREE.SphereBufferGeometry(0.02, 16, 8);

    // basePointLight.add( new THREE.Mesh( bulbGeometry, bulbMat ) );


    for (i = 0; i < postamentsInfo.count; i++) {
        var stone = object.clone();
        stone.position.x = postamentsInfo.startX + postamentsInfo.stepX * i;
        scene.add(stone);

        var pLight = basePointLight.clone();
        pLight.position.set(stone.position.x, 4, stone.position.z + 0.4);
        scene.add(pLight);

        var spot = createBaseSpootLight();
        spot.position.set(stone.position.x, 5, stone.position.z + 0.2);
        spot.target.position.set(stone.position.x, 0, stone.position.z);
        spot.target.updateMatrixWorld();
        scene.add(spot);

        postamentsInfo.postaments.push({
            stone: stone,
            topLight: spot,
            frontLight: pLight,
            warrior: null,
        });


    }

    postamentsInfo.underspot1 = createPostamentSpootLight();
    // scene.add(postamentsInfo.underspot1);
    postamentsInfo.underspot2 = createPostamentSpootLight(0xff00ff);
    // scene.add(postamentsInfo.underspot2);
}

//===================================================================================

function _highLightPostament2(postamentNumber) {

    postamentsInfo.underspot1.position.set(postamentsInfo.postaments[postamentNumber].stone.position.x - 1.5
        , postamentsInfo.postaments[postamentNumber].stone.position.y
        , postamentsInfo.postaments[postamentNumber].stone.position.z + 1.5);

    postamentsInfo.underspot1.target.position.set(postamentsInfo.postaments[postamentNumber].stone.position.x
        , postamentsInfo.postaments[postamentNumber].stone.position.y + 1
        , postamentsInfo.postaments[postamentNumber].stone.position.z);

    postamentsInfo.underspot1.updateMatrixWorld();
    postamentsInfo.underspot1.target.updateMatrixWorld();

    // var lightHelper = new THREE.SpotLightHelper( postamentsInfo.underspot1 );
    // scene.add( lightHelper );

    postamentsInfo.underspot2.position.set(postamentsInfo.postaments[postamentNumber].stone.position.x + 1.5
        , postamentsInfo.postaments[postamentNumber].stone.position.y
        , postamentsInfo.postaments[postamentNumber].stone.position.z + 1.5);

    postamentsInfo.underspot2.target.position.set(postamentsInfo.postaments[postamentNumber].stone.position.x
        , postamentsInfo.postaments[postamentNumber].stone.position.y + 1
        , postamentsInfo.postaments[postamentNumber].stone.position.z);

    postamentsInfo.underspot2.updateMatrixWorld();
    postamentsInfo.underspot2.target.updateMatrixWorld();

    // lightHelper = new THREE.SpotLightHelper( postaments.underspot2 );
    // scene.add( lightHelper );
}

//===================================================================================

function onWindowResize() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

//===================================================================================

function onDocumentMouseMove(event) {
    event.preventDefault();
    mouse.x = ( event.clientX / window.innerWidth ) * 2 - 1;
    mouse.y = -( event.clientY / window.innerHeight ) * 2 + 1;
}

//===================================================================================

/**
 * Определяет и, если надо меняет подстветку, постамена на который наведена или с которого ушла мышь
 */
function detectSelections() {
    rayCaster.setFromCamera(mouse, camera);
    if (flowCamera.oldMousePosition.x != mouse.x
    || flowCamera.oldMousePosition.y != mouse.y) {


        var newHoveredPostamentIndex = -1;
        for (var index = 0; index < postamentsInfo.postaments.length; index++) {
            var objects = [postamentsInfo.postaments[index].stone];
            if (postamentsInfo.postaments[index].warrior != null) {
                objects.push(postamentsInfo.postaments[index].warrior);
            }
            var intersects = rayCaster.intersectObjects(objects, true);
            if (intersects.length > 0) {
                newHoveredPostamentIndex = index;
                break;
            }
        }

        // если новый результат не равен предыдущему, то надо менять подсветку
        if (newHoveredPostamentIndex != postamentsInfo.priorHoveredPostamentIndex) {
            if (postamentsInfo.priorHoveredPostamentIndex != -1) {
                _highLightPostament(postamentsInfo.priorHoveredPostamentIndex, false);
            }
            if (newHoveredPostamentIndex != -1) {
                _highLightPostament(newHoveredPostamentIndex, true);
            }
            postamentsInfo.priorHoveredPostamentIndex = newHoveredPostamentIndex;
        }
    }
}
//===================================================================================

/**
 * Выполняет подсветку для переданного режима посветки
 * @param postamentIndex
 * @param hovered
 * @private
 */
function _highLightPostament(postamentIndex, hovered) {
    const postament = postamentsInfo.postaments[postamentIndex];

    if (hovered){
        postament.topLight.intensity = postamentsInfo.hoveredSpotIntensity;
        postament.topLight.angle = postamentsInfo.hoveredSpotAngle;
    } else {
        postament.topLight.intensity = postamentsInfo.unselectedSpotIntensity;
        postament.topLight.angle = postamentsInfo.unselectedSpotAngle;
    }
}
//===================================================================================
//===================================================================================
//===================================================================================

function doSomeThing() {
    var object = globalGameMetadata.warriorsBaseClasses.findByName("Скелет").models.baseView.clone();

    scene.add(object);
    object.position.z = 0;
    object.position.y = postamentsInfo.postaments[0].stone.position.y + 0.80;
    object.position.z = postamentsInfo.postaments[0].stone.position.z;
    object.position.x = postamentsInfo.startX;

    object.scale.x = 0.9;
    object.scale.y = 0.9;
    object.scale.z = 0.9;

    postamentsInfo.postaments[0].warrior = object;


    // highLightPostament(0);

}