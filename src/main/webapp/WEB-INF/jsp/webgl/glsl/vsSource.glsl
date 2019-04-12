attribute vec4 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uNormalMatrix;
uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;
uniform vec4 uShiftVec;
uniform vec4 uLightDirectionalVector;
uniform vec4 uAmbientLight;
uniform vec4 uDirectionalLightColor;


varying highp vec2 vTextureCoord;
varying highp vec3 vLighting;

void main(void) {
    gl_Position = uProjectionMatrix * uModelViewMatrix * (aVertexPosition + uShiftVec);

    vTextureCoord = aTextureCoord;

    // Apply lighting effect

    highp vec3 ambientLight = vec3(uAmbientLight);
    highp vec3 directionalLightColor = vec3(uDirectionalLightColor);
    highp vec3 directionalVector = normalize(vec3(uLightDirectionalVector));

    highp vec4 transformedNormal = uNormalMatrix * vec4(aVertexNormal, 1.0);

    highp float directional = max(dot(transformedNormal.xyz, directionalVector), 0.0);
    vLighting = ambientLight + (directionalLightColor * directional);
}