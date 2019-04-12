var gl;

var cubeTexture;

var object;

function initArmyEngine() {
    armyMain();
}

//======================================================================================
//======================================================================================
//======================================================================================
//======================================================================================


function initTextures() {
    cubeTexture = loadTexture(gl, "img/beer.jpg");
}

//======================================================================================

function initObject() {
    object = addObjectToScene()
        .setVertexPositions([
            // Front face
            -1.0, -1.0, 1.0,
            1.0, -1.0, 1.0,
            1.0, 1.0, 1.0,
            -1.0, 1.0, 1.0,

            -1.0, -1.0, 1.0,
            1.0, -1.0, 1.0,
            0.0, 0.0, -2.0,

            1.0, 1.0, 1.0,
            -1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

            -1.0, -1.0, 1.0,
            -1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

            1.0, -1.0, 1.0,
            1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

        ])
        .setIndices([
            0, 1, 2, 0, 2, 3,    // front
            4, 5, 6, 7, 8, 9,
            10, 11, 12, 13, 14, 15,
        ])
        .setTextureCoords([
            // Front
            0.0, 1.0,
            1.0, 1.0,
            1.0, 0.0,
            0.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,
        ])
        .setVertexNormals([
            // Front
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,

            0.0, -0.894, -0.447,
            0.0, -0.894, -0.447,
            0.0, -0.894, -0.447,

            0.0, 0.894, -0.447,
            0.0, 0.894, -0.447,
            0.0, 0.894, -0.447,

            -0.894, 0.0, -0.447,
            -0.894, 0.0, -0.447,
            -0.894, 0.0, -0.447,

            0.894, 0.0, -0.447,
            0.894, 0.0, -0.447,
            0.894, 0.0, -0.447,

        ])
        .setTexture(cubeTexture);
    object.translation.z = -6.0;
    object.rotationTranslation.x = 1.0;

    calcNormales(object);


    var object2 = addObjectToScene()
        .setVertexPositions([
            // Front face
            -1.0, -1.0, 1.0,
            1.0, -1.0, 1.0,
            1.0, 1.0, 1.0,
            -1.0, 1.0, 1.0,

            -1.0, -1.0, 1.0,
            1.0, -1.0, 1.0,
            0.0, 0.0, -2.0,

            1.0, 1.0, 1.0,
            -1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

            -1.0, -1.0, 1.0,
            -1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

            1.0, -1.0, 1.0,
            1.0, 1.0, 1.0,
            0.0, 0.0, -2.0,

        ])
        .setIndices([
            // 0, 1, 2, 0, 2, 3,    // front
            4, 5, 6, 7, 8, 9,
            10, 11, 12, 13, 14, 15,
        ])
        .setTextureCoords([
            // Front
            0.0, 1.0,
            1.0, 1.0,
            1.0, 0.0,
            0.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,

            0.0, 0.0,
            0.5, 0.5,
            1.0, 0.0,
        ])
        .setVertexNormals([
            // Front
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,
            0.0, 0.0, 1.0,

            0.0, -0.894, -0.447,
            0.0, -0.894, -0.447,
            0.0, -0.894, -0.447,

            0.0, 0.894, -0.447,
            0.0, 0.894, -0.447,
            0.0, 0.894, -0.447,

            -0.894, 0.0, -0.447,
            -0.894, 0.0, -0.447,
            -0.894, 0.0, -0.447,

            0.894, 0.0, -0.447,
            0.894, 0.0, -0.447,
            0.894, 0.0, -0.447,

        ])
        .setTexture(cubeTexture);
    object2.translation.z = -6.0;
    object2.translation.x = -1.5;
    object2.rotation.y = 0.5;
    object2.rotation.x = 0.7;
}

//======================================================================================

function armyMain() {
    const canvas = document.querySelector("#glCanvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.onmousedown = mouseDown;
    document.body.onmousemove = mouseMove;
    window.onscroll = mouseResize;

    if (canvas.addEventListener) {
        if ('onwheel' in document) {
            // IE9+, FF17+, Ch31+
            canvas.addEventListener("wheel", onWheel);
        } else if ('onmousewheel' in document) {
            // устаревший вариант события
            canvas.addEventListener("mousewheel", onWheel);
        } else {
            // Firefox < 17
            canvas.addEventListener("MozMousePixelScroll", onWheel);
        }
    } else { // IE8-
        canvas.attachEvent("onmousewheel", onWheel);
    }

    // Initialize the GL context
    gl = canvas.getContext("webgl");

    // Only continue if WebGL is available and working
    if (gl === null) {
        alert("Unable to initialize WebGL. Your browser or machine may not support it.");
        return;
    }

    // Set clear color to black, fully opaque
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    // Clear the color buffer with specified clear color
    gl.clear(gl.COLOR_BUFFER_BIT);

    init(gl);

    scene.lightColor.r = 2.0;
    scene.lightColor.g = 1.4;
    scene.lightColor.b = 0.3;

    scene.ambientColor = {
        r: 0.2,
        g: 0.2,
        b: 0.2,};

    scene.lightVector.x = 1.0;
    scene.lightVector.y = 1.0;
    scene.lightVector.z = 5.0;

    loadShaders(gl, "webgl/glsl/vsSource.glsl", "webgl/glsl/fsSource.glsl", finishInitMain);

}

function finishInitMain(shaderProgram) {

    initTextures();

    initObject();

    requestAnimationFrame(render);
}

var downX;
var downY;
var downZ;
var squareRotationYres;
var squareRotationXres;
var squareRotationZres;

function mouseDown(event) {
    if (event.buttons & 1 != 0) {
        squareRotationYres = object.rotation.y;
        squareRotationXres = object.rotation.x;
        squareRotationZres = object.rotation.z;
        downX = event.x;
        downY = event.y;
        downZ = event.z;
    }
}

function mouseMove(event) {
    if (event.buttons & 1 != 0) {
        object.rotation.y = squareRotationYres - (downX - event.x) * 3.1415926 / 180.0;
        if (event.ctrlKey) {
            object.rotation.z = squareRotationZres + (downY - event.y) * 3.1415926 / 180.0;
        } else {
            object.rotation.x = squareRotationXres - (downY - event.y) * 3.1415926 / 180.0;
        }
    }
}

function mouseResize(event) {
    if (event != null) ;
    return true;
}

function onWheel(event){
    (scene.camAngle += event.deltaY / 20.0);
    if (scene.camAngle > 130.0){
        scene.camAngle = 130.0;
    } else if (scene.camAngle < 10.0) {
        scene.camAngle = 10.0;
    }
    event.preventDefault
        ? event.preventDefault()
        : (event.returnValue = false);
}