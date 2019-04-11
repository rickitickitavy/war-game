<!DOCTYPE html>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html;charset=UTF-8">
    <style >
        .gameContainer {
            width: 100%;
            height: 100%;
            background-color: yellow;
        }

        .topMenuContainer{
            width: 100%;
            background-color: #0f0f0f;
            round-clip: 3px;
            height: 40px;
        }

        html, body {
            height: 100%;
            margin: 0;
            padding: 0;
        }
    </style>
    <script src="js/jquery-3.3.1.js"></script>
    <script src="js/gameMetadata.js"></script>
    <script src="js/gl-matrix.js"></script>
    <script src="js/videoEngineUtils.js"></script>
    <script src="js/army.js"></script>
    <script src="js/armyVideoEngine.js"></script>
</head>
<body>

<canvas id="glCanvas">
  Не поддерживается в вашем браузере
</canvas>

<%--<div class="gameContainer">--%>
    <%--<div class="topMenuContainer">--%>

    <%--</div>--%>
        <%--&lt;%&ndash;<h1>Game page</h1>&ndash;%&gt;--%>
        <%--&lt;%&ndash;<h2>Message: ${message}</h2>&ndash;%&gt;--%>
<%--</div>--%>

</body>

</html>
