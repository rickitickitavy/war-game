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

var mercenaryArbor;

var preloadDownCounter = 3;

var form;
var guiFormManager;
var apiRestClient;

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
    flowCamera.updateCamera();
    armyEditorDecorator.lightBugsHolder.moveLightBugsCycle();
    guiFormManager.render();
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
    globalGameMetadata = gameMetadata;

    // загрузчик объектов сцены
    armyModelsLibrary = new GAME.ModelsLibrary(gameMetadata, anisotropy, function(object){
        preloadDownCounter--;
        _checkIfAllPreloadsDone();
    });
    preloadDownCounter += armyModelsLibrary.getObjectsCount();
    armyModelsLibrary.loadLibrary();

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

    guiFormManager = new GAME.GuiFormManager(scene, flowCamera, armyModelsLibrary, renderer);
    armyEditorDecorator = new GAME.ArmyEditorDecorator(scene, render, armyModelsLibrary, flowCamera);
    armyEditorDecorator.decorate();
    apiRestClient = new GAME.API(armyConfigurator.gameContextUUID, function(message){guiFormManager.showMessage("Ошибка обращения к серверу", message)});

    mercenaryArbor = new GAME.MercenaryArbor(scene, flowCamera, guiFormManager, armyModelsLibrary
        , globalGameMetadata, armyEditorDecorator.mercenaryArbor, apiRestClient);

    doSomeThing();

    render();
}

//===================================================================================

function onWindowResize() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    camera.aspect = width / height;
    camera.fov = 1900 / window.innerWidth * 30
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

    // var paper = new GAME.GuiTextPaper(1024, 1024);
    // var geo = new THREE.SphereBufferGeometry(2, 64, 64);
    // var text1 = new GAME.GuiText(0, 400, 1024, 120, "Проба текста перенос слова должен быть где-то тут, но где именно не известно ", 110, "#ffffff", paper);
    // text1.wrapText = true;
    // var mesh = new THREE.Mesh(geo, paper.init());
    //
    //
    // text1.draw();
    // scene.add(mesh);
    // mesh.position.set(0, 2, 6);

    // fn = function(){
    //     text1.text = Date.now() +"";
    //     text1.draw();
    //     window.setTimeout(fn.bind(this), 500);
    // }
    //
    // window.setTimeout(fn.bind(this), 500);
}

