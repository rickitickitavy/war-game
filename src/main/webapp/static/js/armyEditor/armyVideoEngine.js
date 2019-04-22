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
    armyModelsLibrary = new GAME.ArmyModelsLibrary(gameMetadata, anisotropy, function(object){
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
    mercenaryArbor = new GAME.MercenaryArbor(scene, flowCamera, guiFormManager, armyModelsLibrary, globalGameMetadata, armyEditorDecorator.mercenaryArbor);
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
    var geo = new THREE.SphereBufferGeometry(2, 64, 64);
    var text = new GAME.GuiText(0, 0, 512, 512, "Проба текста", 55, "#ffffff");
    text.draw();
    var mesh = new THREE.Mesh(geo, text.material);
    scene.add(mesh);
    mesh.position.set(0, 0, 6);

    geo = new THREE.SphereBufferGeometry(2, 64, 64);
    text = new GAME.GuiText(0, 0, 512, 512, "Проба ", 55, "#0000ff");
    text.draw();
    mesh = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({color: 0xff8822}));
    scene.add(mesh);
    mesh.position.set(3, 0, 4);


}

