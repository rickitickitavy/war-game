<!DOCTYPE html>
<%@ page contentType="text/html; charset=UTF-8" %>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html;charset=UTF-8">
    <style>
        html, body {
            height: 100%;
            margin: 0;
            padding: 0;
        }
    </style>
</head>
<body onload="main();">
    <script src="js/jquery-3.3.1.js"></script>
    <script src="js/three/three.js"></script>

    <script src="js/three/shaders/SSAOShader.js"></script>
    <script src="js/three/postprocessing/EffectComposer.js"></script>
    <script src="js/three/postprocessing/ShaderPass.js"></script>
    <script src="js/three/postprocessing/SSAOPass.js"></script>
    <script src="js/three/shaders/CopyShader.js"></script>
    <script src="js/three/SimplexNoise.js"></script>

    <script src="js/gameMetadata.js"></script>
    <script src="js/three/MTLLoader.js"></script>
    <script src="js/three/OBJLoader.js"></script>
    <script src="js/three/OrbitControls.js"></script>
    <script src="js/three/stats.min.js"></script>
    <script src="js/three/inner/FlowCamera.js"></script>
    <script src="js/armyVideoEngine.js"></script>
    <script src="js/army.js"></script>
</body>

</html>
