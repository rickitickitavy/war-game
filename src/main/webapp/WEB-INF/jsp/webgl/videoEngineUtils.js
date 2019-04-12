var gl = null;

var scene = {
    gl: null,

    lightVector: {
        x : 0.0,
        y : 2.0,
        z : 5.0,
    },

    lightColor: {
        r: 1.0,
        g: 1.0,
        b: 1.0,
    },

    ambientColor: {
        r: 0.1,
        g: 0.1,
        b: 0.1,
    },

    camAngle: 75,
    camPosition: [],
    camDirection: [],
    zNear: 0.1,
    zFar: 100,

    objects: [],

    verticesBuffer: null,
    indicesBuffer: null,
    textureCoordsBuffer: null,
    vertexNormalsBuffer: null,
    texture: null,

    programInfo: null,

};

function init(newGl) {
    scene.gl = newGl;

    gl = newGl;

    scene.verticesBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.verticesBuffer);

    scene.indicesBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, scene.indicesBuffer);

    scene.textureCoordsBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.textureCoordsBuffer);

    scene.vertexNormalsBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.vertexNormalsBuffer);

}
//==============================================================================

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
    image.onload = function () {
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
        alert('Ошибка инициализации программы шейдеров: ' + gl.getProgramInfoLog(shaderProgram));
        return null;
    }

    scene.programInfo = {
        program: shaderProgram,
        attribLocations: {
            vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition'),
            textureCoord: gl.getAttribLocation(shaderProgram, 'aTextureCoord'),
            vertexNormal: gl.getAttribLocation(shaderProgram, 'aVertexNormal'),
        },
        uniformLocations: {
            projectionMatrix: gl.getUniformLocation(shaderProgram, 'uProjectionMatrix'),
            normalMatrix: gl.getUniformLocation(shaderProgram, 'uNormalMatrix'),
            modelViewMatrix: gl.getUniformLocation(shaderProgram, 'uModelViewMatrix'),
            shiftVec: gl.getUniformLocation(shaderProgram, 'uShiftVec'),
            uLightDirectionalVector: gl.getUniformLocation(shaderProgram, 'uLightDirectionalVector'),
            uDirectionalLightColor: gl.getUniformLocation(shaderProgram, 'uDirectionalLightColor'),
            uAmbientLight: gl.getUniformLocation(shaderProgram, 'uAmbientLight'),
            uTexture: gl.getUniformLocation(shaderProgram, 'uTexture')
        },
    };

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

function _vsShaderLoaded(src) {
    this.vsShaderText = src;
    (_loadShaderDone.bind(this))();
}

function _fsShaderLoaded(src) {
    this.fsShaderText = src;
    (_loadShaderDone.bind(this))();
}

function _loadShaderDone() {
    if (this.vsShaderText != null && this.fsShaderText != null) {
        var programm = initShaderProgram(this.gl, this.vsShaderText, this.fsShaderText);
        this.doneCallback(programm);
    }
}

//======================================================================================

function drawScene() {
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


    scene.objects.forEach(object => {
        _drawElement(object, projectionMatrix);
    })

}

//======================================================================================

function clearScene() {
    scene.ojects = [];
}

//======================================================================================

function addObjectToScene() {
    var object = {
        vertexPositions: null,
        indices: null,
        vertexNormals: null,
        textureCoords: null,
        texture: null,
        indicesCount: 0,

        translation: {
            x: 0.0,
            y: 0.0,
            z: 0.0
        },

        rotation: {
            x: 0.0,
            y: 0.0,
            z: 0.0
        },

        rotationTranslation: {
            x: 0.0,
            y: 0.0,
            z: 0.0,
        }, // сдвиг центра для вращения

        setVertexPositions: function (newVertexPositions) {
            this.vertexPositions = new Float32Array(newVertexPositions);
            return this;

        },

        setIndices: function (newIndices) {
            this.indices = new Uint16Array(newIndices);
            this.indicesCount = newIndices.length;
            return this;

        },

        setVertexNormals: function (newVertexNormals) {
            this.vertexNormals = new Float32Array(newVertexNormals);
            return this;

        },

        setTextureCoords: function (newTextureCoords) {
            this.textureCoords = new Float32Array(newTextureCoords);
            return this;

        },

        setTexture(newTexture){
            this.texture = newTexture;
            return this;
        }
    };

    scene.objects.push(object);
    return object;
}

//======================================================================================

function _drawElement(object, projectionMatrix) {
    bindObjectBuffers(object);

    enableVerticesAttribute();
    enableTextureCoordsAttribute();
    enableVertexNormalesAttribute();
    enableIndeciesAttribute();

    gl.useProgram(scene.programInfo.program);

    setViewObjectMatrices(object, projectionMatrix);

    bindObjectTexture(object);

    {
        const type = gl.UNSIGNED_SHORT;
        const offset = 0;
        gl.drawElements(gl.TRIANGLES, object.indicesCount, type, offset);
    }
}

//======================================================================================

function bindObjectTexture(object){
    if (object.texture != null){
        // Tell WebGL we want to affect texture unit 0
        gl.activeTexture(gl.TEXTURE0);
        // Bind the texture to texture unit 0
        gl.bindTexture(gl.TEXTURE_2D, cubeTexture);
        // Tell the shader we bound the texture to texture unit 0
        gl.uniform1i(scene.programInfo.uniformLocations.uSampler, 0);
    }
}
//======================================================================================

function setViewObjectMatrices(object, projectionMatrix) {
    const modelViewMatrix = mat4.create();

    mat4.translate(modelViewMatrix,
        modelViewMatrix,
        [object.translation.x, object.translation.y, object.translation.z, 0.0]);

    mat4.rotate(modelViewMatrix,
        modelViewMatrix,
        object.rotation.x,
        [1, 0, 0]);

    mat4.rotate(modelViewMatrix,
        modelViewMatrix,
        object.rotation.y,
        [0, 1, 0]);

    mat4.rotate(modelViewMatrix,
        modelViewMatrix,
        object.rotation.z,
        [0, 0, 1]);


    const normalMatrix = mat4.create();
    mat4.invert(normalMatrix, modelViewMatrix);
    mat4.transpose(normalMatrix, normalMatrix);

    gl.uniformMatrix4fv(
        scene.programInfo.uniformLocations.projectionMatrix,
        false,
        projectionMatrix);

    gl.uniformMatrix4fv(
        scene.programInfo.uniformLocations.modelViewMatrix,
        false,
        modelViewMatrix);

    gl.uniformMatrix4fv(
        scene.programInfo.uniformLocations.normalMatrix,
        false,
        normalMatrix);

    gl.uniform4fv(
        scene.programInfo.uniformLocations.shiftVec,
        [object.rotationTranslation.x, object.rotationTranslation.y, object.rotationTranslation.z, 0.0]);

    gl.uniform4fv(
        scene.programInfo.uniformLocations.uLightDirectionalVector,
        [scene.lightVector.x, scene.lightVector.y, scene.lightVector.z, 1.0]);

    gl.uniform4fv(
        scene.programInfo.uniformLocations.uDirectionalLightColor,
        [scene.lightColor.r, scene.lightColor.g, scene.lightColor.b, 1.0]);

    gl.uniform4fv(
        scene.programInfo.uniformLocations.uAmbientLight,
        [scene.ambientColor.r, scene.ambientColor.g, scene.ambientColor.b, 0.0]);

}

//======================================================================================

function bindObjectBuffers(object){

    gl.bindBuffer(gl.ARRAY_BUFFER, scene.verticesBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, object.vertexPositions, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, scene.indicesBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, object.indices, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, scene.textureCoordsBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, object.textureCoords, gl.STATIC_DRAW);

    gl.bindBuffer(gl.ARRAY_BUFFER, scene.vertexNormalsBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, object.vertexNormals, gl.STATIC_DRAW);

}
//======================================================================================

function enableVerticesAttribute() {

    const numComponents = 3;  // pull out 3 values per iteration
    const type = gl.FLOAT;    // the data in the buffer is 32bit floats
    const normalize = false;  // don't normalize
    const stride = 0;         // how many bytes to get from one set of values to the next
                              // 0 = use type and numComponents above
    const offset = 0;         // how many bytes inside the buffer to start from
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.verticesBuffer);
    gl.vertexAttribPointer(
        scene.programInfo.attribLocations.vertexPosition,
        numComponents,
        type,
        normalize,
        stride,
        offset);
    gl.enableVertexAttribArray(
        scene.programInfo.attribLocations.vertexPosition);
}

//======================================================================================

function enableTextureCoordsAttribute() {
    const num = 2; // every coordinate composed of 2 values
    const type = gl.FLOAT; // the data in the buffer is 32 bit float
    const normalize = false; // don't normalize
    const stride = 0; // how many bytes to get from one set to the next
    const offset = 0; // how many bytes inside the buffer to start from
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.textureCoordsBuffer);
    gl.vertexAttribPointer(scene.programInfo.attribLocations.textureCoord, num, type, normalize, stride, offset);
    gl.enableVertexAttribArray(scene.programInfo.attribLocations.textureCoord);
}

//======================================================================================

function enableVertexNormalesAttribute(){
    const numComponents = 3;
    const type = gl.FLOAT;
    const normalize = false;
    const stride = 0;
    const offset = 0;
    gl.bindBuffer(gl.ARRAY_BUFFER, scene.vertexNormalsBuffer);
    gl.vertexAttribPointer(
        scene.programInfo.attribLocations.vertexNormal,
        numComponents,
        type,
        normalize,
        stride,
        offset);
    gl.enableVertexAttribArray(
        scene.programInfo.attribLocations.vertexNormal);

}
//======================================================================================

function enableIndeciesAttribute() {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, scene.indicesBuffer);
}

//======================================================================================

function render(now) {
    drawScene();
    requestAnimationFrame(render);
}

//======================================================================================

function findminMaxPairs(vertices, startIndex){
    var minX = null;
    var minY = null;
    var minZ = null;

    var maxX = null;
    var maxY = null;
    var maxZ = null;

    var xPair = {
        minVertex: null,
        maxVertex: null,
    }
    var yPair = {
        minVertex: null,
        maxVertex: null,
    }
    var zPair = {
        minVertex: null,
        maxVertex: null,
    }

    const stopIndex = startIndex + 3;
    for (index = startIndex; index < stopIndex; startIndex++){

    }
    // vertices[index]. < )
    // })


}

function calcNormales(object){
    vertices = [];

    index = 0;
    while (index < object.vertexPositions.length){
        vertices.push({x: object.vertexPositions[index++]
            , y: object.vertexPositions[index++]
            , z: object.vertexPositions[index++]});
    }

    var minMaxPairs = [];
    for (i = 0; i < object.indices.length / 3; i ++){

    }
}
//======================================================================================

