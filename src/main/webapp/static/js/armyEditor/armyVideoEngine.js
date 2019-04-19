var scene;
var camera;
var renderer;
var controls;
var globalGameMetadata;

var flowCamera;
var ssaoPass;
var effectComposer;

var useSSAO = false;
var anisotropy = 4;

var armyModelsLibrary;
var armyEditorDecorator;

var mercenaries;

var preloadDownCounter = 0;

function scene_setup() {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
    // camera = new THREE.OrthographicCamera(20, -20, 10, -10, 0.1, 1000);

    renderer = new THREE.WebGLRenderer({
        antialias: true,
        // precision: "highp",
        // logarithmicDepthBuffer: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = true;
    document.body.appendChild(renderer.domElement);

    window.addEventListener('resize', onWindowResize, false);

    stats = new Stats();
    container = document.createElement('div');
    document.body.appendChild(container);
    container.appendChild(stats.dom);

    // rayCaster = new THREE.Raycaster();

    if (useSSAO) {
        var width = window.innerWidth;
        var height = window.innerHeight;
        ssaoPass = new THREE.SSAOPass(scene, camera, width, height);
        ssaoPass.kernelRadius = 16;
        ssaoPass.output = THREE.SSAOPass.OUTPUT.Default;
        effectComposer = new THREE.EffectComposer(renderer);
        effectComposer.addPass(ssaoPass);
    }

    flowCamera = new THREE.FlowCamera(camera, new THREE.Vector3(0, 5.4, 14), new THREE.Vector3(0, 3, 0)
        , {
            topLeft: new THREE.Vector2(-15.5, -4.5),
            bottomRight: new THREE.Vector2(9.5, 17.5)
        });
    flowCamera.heightRestrictions.top = 200;
    // flowCamera.enabled = false;
}

//-------------------------------------------------------------------------------

function render() {
    requestAnimationFrame(render);
    mercenaries.detectSelections();
    flowCamera.updateCamera();
    stats.begin();
    if (useSSAO){
        effectComposer.render();
    } else {
        renderer.render(scene, camera);
    }
    stats.end();
}

//-------------------------------------------------------------------------------

function initArmy3DGraphics(gameMetadata) {

    scene_setup();
    window.onresize = onWindowResize;

    // количество загружаемых объектов увеличим на количество базовых классов
    preloadDownCounter += gameMetadata.warriorsBaseClasses.length;

    // загрузчик объектов сцены
    armyModelsLibrary = new GAME.ArmyModelsLibrary(anisotropy, function(object){
        preloadDownCounter--;
        _checkIfAllPreloadsDone();
    });
    preloadDownCounter += armyModelsLibrary.getObjectsCount();
    armyModelsLibrary.loadLibrary();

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

    armyEditorDecorator = new GAME.ArmyEditorDecorator(scene, render, armyModelsLibrary);
    armyEditorDecorator.decorate();
    mercenaries = new GAME.ArmyHeroPlaces(scene, flowCamera, armyModelsLibrary, globalGameMetadata, armyEditorDecorator.mercenaryArbor);

    doSomeThing();

    render();
}

//===================================================================================

function onWindowResize() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    if (useSSAO) {
        ssaoPass.setSize(width, height);
    }
}

//===================================================================================

//===================================================================================
//===================================================================================
//===================================================================================

function doSomeThing() {
    var object = globalGameMetadata.warriorsBaseClasses.findByName("Скелет").models.baseView.clone();

    mercenaries.stones[3].heroObject = object;
    mercenaries.stones[3].object3D.add(object);

    object.position.y = 0.65;

    object.scale.x = 0.9;
    object.scale.y = 0.9;
    object.scale.z = 0.9;


}