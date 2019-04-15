var scene;
var camera;
var renderer;
var controls;
var mtlLoader;
var loader;
var objLoader;
var rayCaster;
var mouse;


var leftLight;

var leftLightStep = -0.58;
var stats;

var pointLight;
var pointLightStep = -0.3;

var postaments = {
    startX: -6,
    stepX: 2.25,
    count: 6,
    postaments: [],
    postamentMaterial: null,

    underspot1: null,
    underspot2: null,

};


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

    loader = new THREE.ObjectLoader();
    objLoader = THREE.OBJLoader();
    mtlLoader = new THREE.MTLLoader();

    document.body.appendChild(renderer.domElement);


    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 1.0;
    controls.enableZoom = true;
    // renderer.domElement

    mouse = new THREE.Vector2();
    rayCaster = new THREE.Raycaster();

    stats = new Stats();
    container = document.createElement('div');
    document.body.appendChild(container);
    container.appendChild(stats.dom);
}

//-------------------------------------------------------------------------------

function render() {

    // rayCaster.setFromCamera(mouse, camera );
    // var intersects = rayCaster.intersectObject( mesh );
    //
    // if (intersects.length > 0){
    //     intersects.forEach(intersect => {
    //
    //     });
    // }

    // leftLight.position.z += leftLightStep;
    // if (leftLight.position.z < -50) {
    //     leftLightStep = 0.38;
    // } else if (leftLight.position.z > 50) {
    //     leftLightStep = -0.38;
    // }
    //
    // pointLight.position.x += pointLightStep;
    // if (pointLight.position.x < -8) {
    //     pointLightStep = 0.18;
    // } else if (pointLight.position.x > 8) {
    //     pointLightStep = -0.18;
    // }
    //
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

    var ambient = new THREE.AmbientLight( 0xffffff, 0.4 );
    scene.add( ambient );
}

//-------------------------------------------------------------------------------

function createBaseSpootLight(){
    var spotLight = new THREE.SpotLight( 0xffffff, 2 );
    // spotLight.position.set( 0, 7, - 0.6 );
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

function createPostamentSpootLight(color){
    var spotLight = new THREE.SpotLight( color, 4 );
    // spotLight.position.set( 0, 7, - 0.6 );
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

function setDecorations() {
    // scene.background = new THREE.Color( 0xa0a0a0 );

    var mesh = new THREE.Mesh(
        new THREE.PlaneBufferGeometry(300, 300)
        , new THREE.MeshPhongMaterial({
            color: 0x999999,
            depthWrite: false
        }));
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    scene.add(mesh);

}

//-------------------------------------------------------------------------------

function testInit() {

    scene_setup();
    setLight();

    setDecorations();

    camera.position.z = 16;
    camera.position.y = 6.4;
    camera.position.x = 0;
    camera.lookAt(0, 0, 0);


    mtlLoader.setTexturePath('/war-game/war-game_main/webapp/WEB-INF/jsp/webgl/img/textures/');
    mtlLoader.setPath('/war-game/war-game_main/webapp/WEB-INF/jsp/webgl/mtl/');

    createPostaments();

    highLightPostament(0);

    mtlLoader.load('skeleton.mtl', function (materials) {

        materials.preload();

        var objLoader = new THREE.OBJLoader();
        objLoader.setPath('/war-game/war-game_main/webapp/WEB-INF/jsp/webgl/obj/');

        objLoader.setMaterials(materials);
        objLoader.load('skeleton.obj', function (object) {

            scene.add(object);
            object.position.z = 0;
            object.position.y = postaments.postaments[0].position.y + 0.80;
            object.position.z = postaments.postaments[0].position.z;
            object.position.x = postaments.startX;

            object.castShadow = true;
            object.receiveShadow = true;
            object.children.forEach(child => {
                child.castShadow = true;
                child.receiveShadow = true;
            });

            object.scale.x = 0.9;
            object.scale.y = 0.9;
            object.scale.z = 0.9;

            // const skeleton = new THREE.SkeletonHelper( object );
            // skeleton.visible = true;
            // scene.add( skeleton );
        });

    });

    render();
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

//===================================================================================

function createPostaments() {

    postaments.postamentMaterial = new THREE.MeshPhongMaterial({color: 0x00ff00});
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
        spot.position.set(postament.position.x, 5 , postament.position.z + 0.2);
        spot.target.position.set(postament.position.x, 0  , postament.position.z);
        spot.target.updateMatrixWorld();
        scene.add(spot);

        // var lightHelper = new THREE.SpotLightHelper( spot );
        // scene.add( lightHelper );
        //
        // shadowCameraHelper = new THREE.CameraHelper( spot.shadow.camera );
        // scene.add( shadowCameraHelper );
    }

    // postaments.underspot1 = createBaseSpootLight();

    postaments.underspot1 = createPostamentSpootLight(0xffff00);
    // scene.add(postaments.underspot1);
    postaments.underspot2 = createPostamentSpootLight(0xff00ff);
    // scene.add(postaments.underspot2);
}
//===================================================================================

function highLightPostament(postamentNumber){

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

function createPlusObject() {

}

//===================================================================================
//===================================================================================