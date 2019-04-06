var canvas;
var context;

// Vertex shader program

const vsSource = `
    attribute vec4 aVertexPosition;

    uniform mat4 uModelViewMatrix;
    uniform mat4 uProjectionMatrix;

    void main() {
      gl_Position = uProjectionMatrix * uModelViewMatrix * aVertexPosition;
    }
  `;

const fsSource = `
    void main() {
      gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);
    }
  `;


const programInfo = {
    program: shaderProgram,
    attribLocations: {
        vertexPosition: gl.getAttribLocation(shaderProgram, 'aVertexPosition'),
    },
    uniformLocations: {
        projectionMatrix: gl.getUniformLocation(shaderProgram, 'uProjectionMatrix'),
        modelViewMatrix: gl.getUniformLocation(shaderProgram, 'uModelViewMatrix'),
    },
};

function initShaderProgram(context, vsSource, fsSource) {
    const vertexShader = loadShader(context, context.VERTEX_SHADER, vsSource);
    const fragmentShader = loadShader(context, context.FRAGMENT_SHADER, fsSource);

    // Create the shader program

    const shaderProgram = context.createProgram();
    context.attachShader(shaderProgram, vertexShader);
    context.attachShader(shaderProgram, fragmentShader);
    context.linkProgram(shaderProgram);

    // If creating the shader program failed, alert

    if (!context.getProgramParameter(shaderProgram, context.LINK_STATUS)) {
        alert('Unable to initialize the shader program: ' + context.getProgramInfoLog(shaderProgram));
        return null;
    }

    return shaderProgram;
}


function loadShader(context, type, source) {
    const shader = context.createShader(type);

    // Send the source to the shader object
    context.shaderSource(shader, source);

    // Compile the shader program
    context.compileShader(shader);

    // See if it compiled successfully
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
        alert('An error occurred compiling the shaders: ' + context.getShaderInfoLog(shader));
        context.deleteShader(shader);
        return null;
    }

    return shader;
}

function init() {
    canvas = document.getElementById("testCanvas");
    if (canvas.getContext) {
        context = canvas.getContext("webgl");
        if (context){
            context.clearColor(0.0, 0.0, 0.0, 1.0);
            context.clear(context.COLOR_BUFFER_BIT);

            initShaderProgram(context, vsSource, fsSource);

        } else {
            alert("WebGl not supported");
        }

    }
}


function initBuffers(context) {

    // Create a buffer for the square's positions.

    const positionBuffer = context.createBuffer();

    // Select the positionBuffer as the one to apply buffer
    // operations to from here out.
    context.bindBuffer(context.ARRAY_BUFFER, positionBuffer);

    // Now create an array of positions for the square.

    const positions = [
        -1.0,  1.0,
        1.0,  1.0,
        -1.0, -1.0,
        1.0, -1.0,
    ];

    // Now pass the list of positions into WebGL to build the
    // shape. We do this by creating a Float32Array from the
    // JavaScript array, then use it to fill the current buffer.

    context.bufferData(context.ARRAY_BUFFER,
        new Float32Array(positions),
        context.STATIC_DRAW);

    return {
        position: positionBuffer,
    };
}


function drawScene(context, programInfo, buffers) {
    context.clearColor(0.0, 0.0, 0.0, 1.0);  // Clear to black, fully opaque
    context.clearDepth(1.0);                 // Clear everything
    context.enable(context.DEPTH_TEST);           // Enable depth testing
    context.depthFunc(context.LEQUAL);            // Near things obscure far things

    // Clear the canvas before we start drawing on it.

    context.clear(context.COLOR_BUFFER_BIT | context.DEPTH_BUFFER_BIT);

    // Create a perspective matrix, a special matrix that is
    // used to simulate the distortion of perspective in a camera.
    // Our field of view is 45 degrees, with a width/height
    // ratio that matches the display size of the canvas
    // and we only want to see objects between 0.1 units
    // and 100 units away from the camera.

    const fieldOfView = 45 * Math.PI / 180;   // in radians
    const aspect = context.canvas.clientWidth / context.canvas.clientHeight;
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

    // Tell WebGL how to pull out the positions from the position
    // buffer into the vertexPosition attribute.
    {
        const numComponents = 2;  // pull out 2 values per iteration
        const type = gl.FLOAT;    // the data in the buffer is 32bit floats
        const normalize = false;  // don't normalize
        const stride = 0;         // how many bytes to get from one set of values to the next
                                  // 0 = use type and numComponents above
        const offset = 0;         // how many bytes inside the buffer to start from
        context.bindBuffer(gl.ARRAY_BUFFER, buffers.position);
        context.vertexAttribPointer(
            programInfo.attribLocations.vertexPosition,
            numComponents,
            type,
            normalize,
            stride,
            offset);
        context.enableVertexAttribArray(
            programInfo.attribLocations.vertexPosition);
    }

    // Tell WebGL to use our program when drawing

    context.useProgram(programInfo.program);

    // Set the shader uniforms

    context.uniformMatrix4fv(
        programInfo.uniformLocations.projectionMatrix,
        false,
        projectionMatrix);
    context.uniformMatrix4fv(
        programInfo.uniformLocations.modelViewMatrix,
        false,
        modelViewMatrix);

    {
        const offset = 0;
        const vertexCount = 4;
        context.drawArrays(context.TRIANGLE_STRIP, offset, vertexCount);
    }
}