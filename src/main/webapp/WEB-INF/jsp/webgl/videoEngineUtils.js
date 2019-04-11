var scene = {
    gl: null,

    lightVector: [],
    lightColor: [],
    ambientColor: [],

    camAngle: 75,
    camPosition: [],
    camDirection: [],
    zNear: 0.1,
    zFar: 100,

    objects: [],

    positionBuffer: [],
    indicesBuffer: [],

};

function init(gl){
    scene.gl = gl;

    scene.positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

    scene.indicesBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, positionBuffer);

}


function loadTexture(gl, url, callback) {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);

    // Because images have to be download over the internet
    // they might take a moment until they are ready.
    // Until then put a single pixel in the texture so we can
    // use it immediately. When the image has finished downloading
    // we'll update the texture with the contents of the image.
    const level = 0;
    const internalFormat = gl.RGBA;
    const width = 1;
    const height = 1;
    const border = 0;
    const srcFormat = gl.RGBA;
    const srcType = gl.UNSIGNED_BYTE;
    const pixel = new Uint8Array([0, 0, 255, 255]);  // opaque blue
    gl.texImage2D(gl.TEXTURE_2D, level, internalFormat,
        width, height, border, srcFormat, srcType,
        pixel);

    const image = new Image();
    image.onload = function() {
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, level, internalFormat,
            srcFormat, srcType, image);

        // WebGL1 has different requirements for power of 2 images
        // vs non power of 2 images so check if the image is a
        // power of 2 in both dimensions.
        if (isPowerOf2(image.width) && isPowerOf2(image.height)) {
            // Yes, it's a power of 2. Generate mips.
            gl.generateMipmap(gl.TEXTURE_2D);
        } else {
            // No, it's not a power of 2. Turn off mips and set
            // wrapping to clamp to edge
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        }

        // callback for user-defined action
        if (callback != null) {
            callback(image, texture);
        }
    };
    image.src = url;

    return texture;
}

function isPowerOf2(value) {
    return (value & (value - 1)) == 0;
}
//======================================================================================

/**
 * Ассинхронно загрузить файл
 * @param url
 * @param callback
 */
function loadFile(url, callback) {
    jQuery.ajax({
        url: url,
        dataType: 'script',
        success: callback,
        async: true
    });
}
//======================================================================================

function loadShader(gl, type, source) {
    const shader = gl.createShader(type);

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        alert('Ошибка компиляции шейдера : ' + gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }

    return shader;
}

//======================================================================================

function initShaderProgram(gl, vsSource, fsSource) {
    const vertexShader = loadShader(gl, gl.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(gl, gl.FRAGMENT_SHADER, fsSource);

    // Create the shader program

    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);

    // If creating the shader program failed, alert

    if (!gl.getProgramParameter(shaderProgram, gl.LINK_STATUS)) {
        alert('Ошибка инициализации программы шейдоров: ' + gl.getProgramInfoLog(shaderProgram));
        return null;
    }

    return shaderProgram;
}
//======================================================================================


/**
 * Загрузить и скомпилировать шейдеры в программу
 * @param gl
 * @param vertexShaderUrl
 * @param fragmentShaderUrl
 * @param doneCallback   должен принимать программу
 */
function loadShaders(gl, vertexShaderUrl, fragmentShaderUrl, doneCallback) {
    var loadStruct = {
        gl: gl,
        vsShaderText: null,
        fsShaderText: null,
        doneCallback: doneCallback
    }

    loadFile(vertexShaderUrl, _vsShaderLoaded.bind(loadStruct));
    loadFile(fragmentShaderUrl, _fsShaderLoaded.bind(loadStruct));

}

function _vsShaderLoaded(src){
    this.vsShaderText = src;
    (_loadShaderDone.bind(this))();
}

function _fsShaderLoaded(src){
    this.fsShaderText = src;
    (_loadShaderDone.bind(this))();
}

function _loadShaderDone(){
    if (this.vsShaderText != null && this.fsShaderText != null){
        var programm = initShaderProgram(this.gl, this.vsShaderText, this.fsShaderText);
        this.doneCallback(programm);
    }
}
//======================================================================================

function drawScene(){
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clearDepth(1.0);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const fieldOfView = scene.camAngle * Math.PI / 180;   // in radians
    const aspect = gl.canvas.clientWidth / gl.canvas.clientHeight;

    const projectionMatrix = mat4.create();
    mat4.perspective(projectionMatrix,
        fieldOfView,
        aspect,
        scene.zNear,
        scene.zFar);

    const modelViewMatrix = mat4.create();


}
//======================================================================================

function clearScene(){
    scene.ojects = [];
}
//======================================================================================

function addObjectToScene(){
    var object = {
        vertexes: [],
        indicies: [],
        normales: [],
        texturecoords: [],
        texture: null,

        translation: [0.0, 0.0, 0.0, 0.0],
        rotation: [0.0, 0.0, 0.0],
        rotationTranslation: [0.0, 0.0, 0.0, 0.0], // сдвиг центра для вращения
    }
    scene.objects.push(object);
    return object;
}
//======================================================================================

function _drawElement(object){

}
//======================================================================================

