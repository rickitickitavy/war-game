var scene;
var camera;
var renderer;
var controls;
var globalGameMetadata;

var postaments = {
    startX: -6,
    stepX: 2.25,
    count: 6,
    postaments: [],
    postamentMaterial: null,

    underspot1: null,
    underspot2: null,

};

var preloadDownCounter = 1;

function scene_setup() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({
        antialias: true,
        precision: "highp",
        logarithmicDepthBuffer: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);

    renderer.gammaInput = true;
    // renderer.gammaOutput = true;

    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    window.addEventListener('resize', onWindowResize, false);
    renderer.physicallyCorrectLights = true;

    document.body.appendChild(renderer.domElement);


    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 1.0;
    controls.enableZoom = true;
    // renderer.domElement

    stats = new Stats();
    container = document.createElement('div');
    document.body.appendChild(container);
    container.appendChild(stats.dom);

}

//-------------------------------------------------------------------------------

function render() {
    requestAnimationFrame(render);
    renderer.render(scene, camera);
    stats.update();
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

    // scene.add(leftLight);

    var ambient = new THREE.AmbientLight(0xffffff, 0.4);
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
    var spotLight = new THREE.SpotLight(color, 4);
    spotLight.angle = Math.PI / 12;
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

    camera.position.z = 16;
    camera.position.y = 6.4;
    camera.position.x = 0;
    camera.lookAt(0, 0, 0);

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
                    checkIfAllPreloadsDone();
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
            postaments.postamentMaterial = new THREE.MeshPhongMaterial({map: texture});
            preloadDownCounter--;
            checkIfAllPreloadsDone();
        })
}

//===================================================================================

function checkIfAllPreloadsDone() {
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

    // postaments.postamentMaterial = new THREE.MeshPhongMaterial({color: 0x00ff00});
    // postaments.postamentMaterial.receiveShadow = true;
    // postaments.postamentMaterial.metalness = 0.1;

    bulbMat = new THREE.MeshStandardMaterial({
        emissive: 0xffffee,
        emissiveIntensity: 1,
        color: 0x000000
    });

    // postaments.postamentMaterial.antialias = true;

    object = new THREE.Mesh(new THREE.CylinderBufferGeometry(0.6, 0.8, 0.4, 40, 5), postaments.postamentMaterial);
    object.castShadow = true;
    object.receiveShadow = true;
    object.position.y = 2.5;
    object.position.z = -1;

    const basePointLight = new THREE.PointLight(0xffee88, 3, 2, 0.4);
    basePointLight.castShadow = true;
    var bulbGeometry = new THREE.SphereBufferGeometry(0.02, 16, 8);

    // basePointLight.add( new THREE.Mesh( bulbGeometry, bulbMat ) );


    for (i = 0; i < postaments.count; i++) {
        var postament = object.clone();
        postaments.postaments.push(postament);
        postament.position.x = postaments.startX + postaments.stepX * i;
        scene.add(postament);

        var pLight = basePointLight.clone();
        pLight.position.set(postament.position.x, 4, postament.position.z + 0.4);
        scene.add(pLight);

        var spot = createBaseSpootLight();
        spot.position.set(postament.position.x, 5, postament.position.z + 0.2);
        spot.target.position.set(postament.position.x, 0, postament.position.z);
        spot.target.updateMatrixWorld();
        scene.add(spot);
    }

    postaments.underspot1 = createPostamentSpootLight();
    // scene.add(postaments.underspot1);
    postaments.underspot2 = createPostamentSpootLight(0xff00ff);
    // scene.add(postaments.underspot2);
}

//===================================================================================

function highLightPostament(postamentNumber) {

    postaments.underspot1.position.set(postaments.postaments[postamentNumber].position.x - 1.5
        , postaments.postaments[postamentNumber].position.y
        , postaments.postaments[postamentNumber].position.z + 1.5);

    postaments.underspot1.target.position.set(postaments.postaments[postamentNumber].position.x
        , postaments.postaments[postamentNumber].position.y + 1
        , postaments.postaments[postamentNumber].position.z);

    postaments.underspot1.updateMatrixWorld();
    postaments.underspot1.target.updateMatrixWorld();

    // var lightHelper = new THREE.SpotLightHelper( postaments.underspot1 );
    // scene.add( lightHelper );

    postaments.underspot2.position.set(postaments.postaments[postamentNumber].position.x + 1.5
        , postaments.postaments[postamentNumber].position.y
        , postaments.postaments[postamentNumber].position.z + 1.5);

    postaments.underspot2.target.position.set(postaments.postaments[postamentNumber].position.x
        , postaments.postaments[postamentNumber].position.y + 1
        , postaments.postaments[postamentNumber].position.z);

    postaments.underspot2.updateMatrixWorld();
    postaments.underspot2.target.updateMatrixWorld();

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


function doSomeThing() {
    var object = globalGameMetadata.warriorsBaseClasses.findByName("Скелет").models.baseView.clone();

    scene.add(object);
    object.position.z = 0;
    object.position.y = postaments.postaments[0].position.y + 0.80;
    object.position.z = postaments.postaments[0].position.z;
    object.position.x = postaments.startX;

    object.scale.x = 0.9;
    object.scale.y = 0.9;
    object.scale.z = 0.9;

    // highLightPostament(0);

}