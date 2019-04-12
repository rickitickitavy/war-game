var programInfo;
var shaderProgram;
var buffers;
var gl;

var squareRotationX = 0;
var squareRotationY = 0;
var squareRotationZ = 0;

var cubeTexture;

var camAngle = 75.0;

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

function initBuffers(gl) {

    // Now create an array of positions for the cube.
    const positions = [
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

    ];

    // Create a buffer for the square's positions.
    const positionBuffer = gl.createBuffer();

    // Select the positionBuffer as the one to apply buffer
    // operations to from here out.
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);

    // Now pass the list of positions into WebGL to build the
    // shape. We do this by creating a Float32Array from the
    // JavaScript array, then use it to fill the current buffer.
    gl.bufferData(gl.ARRAY_BUFFER,
        new Float32Array(positions),
        gl.STATIC_DRAW);


    const indices = [
        0, 1, 2,   0, 2, 3,    // front
        4, 5, 6,   7, 8, 9,
        10, 11, 12,   13, 14, 15,
    ];

    const indexBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,
        new Uint16Array(indices), gl.STATIC_DRAW);


    const textureCoordinates = [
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
    ];

    const textureCoordBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, textureCoordBuffer);

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(textureCoordinates),
        gl.STATIC_DRAW);


    const vertexNormals = [
        // Front
        0.0, 0.0, 1.0,
        0.0, 0.0, 1.0,
        0.0, 0.0, 1.0,
        0.0, 0.0, 1.0,

        -0.8, 0.0, -0.5,
        -0.8, 0.0, -0.5,
        -0.8, 0.0, -0.5,

        0.83, 0.0, -0.5,
        0.83, 0.0, -0.5,
        0.83, 0.0, -0.5,

        0.0, 0.0, -0.2,
        0.0, 0.0, -0.2,
        0.0, 0.0, -0.9,

        0.0, 0.0, -0.2,
        0.0, 0.0, -0.2,
        0.0, 0.0, -0.9,

    ];

    const normalBuffer = gl.createBuffer();

    gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);

    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertexNormals),
        gl.STATIC_DRAW);


    return {
        position: positionBuffer,
        indices: indexBuffer,
        textureCoord: textureCoordBuffer,
        normal: normalBuffer,
    };

}

//======================================================================================

function drawScene(gl, programInfo, buffers) {
    gl.clearColor(0.0, 0.0, 0.0, 1.0);  // Clear to black, fully opaque
    gl.clearDepth(1.0);                 // Clear everything
    gl.enable(gl.DEPTH_TEST);           // Enable depth testing
    gl.depthFunc(gl.LEQUAL);            // Near things obscure far things

    // Clear the canvas before we start drawing on it.

    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // Create a perspective matrix, a special matrix that is
    // used to simulate the distortion of perspective in a camera.
    // Our field of view is 45 degrees, with a width/height
    // ratio that matches the display size of the canvas
    // and we only want to see objects between 0.1 units
    // and 100 units away from the camera.

    const fieldOfView = camAngle * Math.PI / 180;   // in radians
    const aspect = gl.canvas.clientWidth / gl.canvas.clientHeight;
    const zNear = 0.1;
    const zFar = 100.0;
    const projectionMatrix = mat4.create();

    // note: glmatrix.js always has the first argument
    // as the destination to receive the result.
    mat4.perspective(projectionMatrix,
        fieldOfView,
        aspect,
        zNear,
        zFar);

    // Set the drawing position to the "identity" point, which is
    // the center of the scene.
    const modelViewMatrix = mat4.create();

    // Now move the drawing position a bit to where we want to
    // start drawing the square.

    mat4.translate(modelViewMatrix,     // destination matrix
        modelViewMatrix,     // matrix to translate
        [-0.0, 0.0, -6.0]);  // amount to translate

    mat4.rotate(modelViewMatrix,  // destination matrix
        modelViewMatrix,  // matrix to rotate
        squareRotationZ,   // amount to rotate in radians
        // -3.1415925 / 4,
        [0, 0, 1]);       // axis to rotate around

    mat4.rotate(modelViewMatrix,  // destination matrix
        modelViewMatrix,  // matrix to rotate
        squareRotationY,   // amount to rotate in radians
        [0, 1, 0]);       // axis to rotate around

    mat4.rotate(modelViewMatrix,  // destination matrix
        modelViewMatrix,  // matrix to rotate
        squareRotationX,   // amount to rotate in radians
        [1, 0, 0]);       // axis to rotate around

    const normalMatrix = mat4.create();
    mat4.invert(normalMatrix, modelViewMatrix);
    mat4.transpose(normalMatrix, normalMatrix);

    {
        const num = 2; // every coordinate composed of 2 values
        const type = gl.FLOAT; // the data in the buffer is 32 bit float
        const normalize = false; // don't normalize
        const stride = 0; // how many bytes to get from one set to the next
        const offset = 0; // how many bytes inside the buffer to start from
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers.textureCoord);
        gl.vertexAttribPointer(programInfo.attribLocations.textureCoord, num, type, normalize, stride, offset);
        gl.enableVertexAttribArray(programInfo.attribLocations.textureCoord);
    }


    // Tell WebGL how to pull out the positions from the position
    // buffer into the vertexPosition attribute.
    {

        const numComponents = 3;  // pull out 3 values per iteration
        const type = gl.FLOAT;    // the data in the buffer is 32bit floats
        const normalize = false;  // don't normalize
        const stride = 0;         // how many bytes to get from one set of values to the next
                                  // 0 = use type and numComponents above
        const offset = 0;         // how many bytes inside the buffer to start from
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers.position);
        gl.vertexAttribPointer(
            programInfo.attribLocations.vertexPosition,
            numComponents,
            type,
            normalize,
            stride,
            offset);
        gl.enableVertexAttribArray(
            programInfo.attribLocations.vertexPosition);

    }

    {
        const numComponents = 3;
        const type = gl.FLOAT;
        const normalize = false;
        const stride = 0;
        const offset = 0;
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers.normal);
        gl.vertexAttribPointer(
            programInfo.attribLocations.vertexNormal,
            numComponents,
            type,
            normalize,
            stride,
            offset);
        gl.enableVertexAttribArray(
            programInfo.attribLocations.vertexNormal);
    }

    // Tell WebGL which indices to use to index the vertices
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers.indices);


    // Tell WebGL to use our program when drawing
    gl.useProgram(programInfo.program);

// Set the shader uniforms
    gl.uniformMatrix4fv(
        programInfo.uniformLocations.projectionMatrix,
        false,
        projectionMatrix);

    gl.uniformMatrix4fv(
        programInfo.uniformLocations.modelViewMatrix,
        false,
        modelViewMatrix);

    gl.uniformMatrix4fv(
        programInfo.uniformLocations.normalMatrix,
        false,
        normalMatrix);

    var objShift = [0.4, 0.0, 0.0, 0.0];

    gl.uniform4fv(
        programInfo.uniformLocations.shiftVec,
        objShift);

    var lightDirectionalVector = [-1.0, 1.0, 1.0, 0.0];

    gl.uniform4fv(
        programInfo.uniformLocations.uLightDirectionalVector,
        lightDirectionalVector);

    // Tell WebGL we want to affect texture unit 0
    gl.activeTexture(gl.TEXTURE0);
    // Bind the texture to texture unit 0
    gl.bindTexture(gl.TEXTURE_2D, cubeTexture);
    // Tell the shader we bound the texture to texture unit 0
    gl.uniform1i(programInfo.uniformLocations.uSampler, 0);

    {
        const vertexCount = 12;
        const type = gl.UNSIGNED_SHORT;
        const offset = 0;
        gl.drawElements(gl.TRIANGLES, vertexCount, type, offset);
    }
}

//======================================================================================
function render(now) {
    drawScene(gl, programInfo, buffers);
    requestAnimationFrame(render);
}

//======================================================================================

function armyMain() {
    const canvas = document.querySelector("#glCanvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.onmousedown = mouseDown;
    document.body.onmousemove = mouseMove;
    window.onscroll = mouseResize;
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

    loadShaders(gl, "webgl/glsl/vsSource.glsl", "webgl/glsl/fsSource.glsl", finishInitMain);
}

function finishInitMain(shaderProgram) {

    programInfo = {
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
            uSampler: gl.getUniformLocation(shaderProgram, 'uSampler')
        },
    };

    buffers = initBuffers(gl);

    initTextures();

    requestAnimationFrame(render);

    var data = newData().func(4);

    if (data != null);
}

function newData(){
    return {
        someData: [1, 2, 3],
        func: function(el1){
            this.someData[1] = el1;
            return this;
        }
    }
}

var downX;
var downY;
var downZ;
var squareRotationYres;
var squareRotationXres;
var squareRotationZres;

function mouseDown(event) {
    if (event.buttons & 1 != 0) {
        squareRotationYres = squareRotationY;
        squareRotationXres = squareRotationX;
        squareRotationZres = squareRotationZ;
        downX = event.x;
        downY = event.y;
        downZ = event.z;
    }
}

function mouseMove(event) {
    if (event.buttons & 1 != 0) {
        squareRotationY = squareRotationYres - (downX - event.x) * 3.1415926 / 180.0;
        if (event.ctrlKey){
            squareRotationZ = squareRotationZres + (downY - event.y) * 3.1415926 / 180.0;
        } else {
            squareRotationX = squareRotationXres - (downY - event.y) * 3.1415926 / 180.0;
        }
    }
}

function mouseResize(event) {
    if (event != null);
    return true ;
}