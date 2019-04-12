var scene;
var camera;
var renderer;
var controls;
var mtlLoader
var loader;
var objLoader;

function scene_setup() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    loader = new THREE.ObjectLoader();
    objLoader = new THREE.OBJLoader();
    mtlLoader = new THREE.MTLLoader();

    document.body.appendChild(renderer.domElement);


    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 1.0;
    controls.enableZoom = true;
    // renderer.domElement
}

//-------------------------------------------------------------------------------

function render() {
    requestAnimationFrame(render);
    renderer.render(scene, camera);
}

//-------------------------------------------------------------------------------

function setLight() {
    var keyLight = new THREE.DirectionalLight(new THREE.Color('hsl(30, 100%, 75%)'), 1.0);
    keyLight.position.set(-100, 0, 100);

    var fillLight = new THREE.DirectionalLight(new THREE.Color('hsl(240, 100%, 75%)'), 0.75);
    fillLight.position.set(100, 0, 100);

    var backLight = new THREE.DirectionalLight(0xffffff, 1.0);
    backLight.position.set(100, 0, -100).normalize();

    scene.add(keyLight);
    scene.add(fillLight);
    scene.add(backLight);
}

//-------------------------------------------------------------------------------

function initArmyVideoPlay(){

    scene_setup();
    setLight();

    window.onresize = onWindowResize;

        // var geometry = new THREE.BoxGeometry(1, 1, 1);
    // var material = new THREE.MeshBasicMaterial({color: 0x00ff00});
    // var cube = new THREE.Mesh(geometry, material);
    // scene.add(cube);

    camera.position.z = 10;


    mtlLoader.setTexturePath('/models/textures/');
    mtlLoader.setPath('/models/mtl/');


    mtlLoader.load('skeleton.mtl', function (materials) {

        materials.preload();

        var objLoader = new THREE.OBJLoader();
        objLoader.setPath('/models/obj/');

        objLoader.setMaterials(materials);
        objLoader.load('skeleton.obj', function (object) {

            scene.add(object);
            object.position.y = 0  ;
        });

    });

    render();
}

function onWindowResize() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize( width, height );
}
