<%@ page contentType="text/html; charset=UTF-8" %>
<!DOCTYPE html>
<%@ include file="mainMenu/imports.jsp" %>
<html lang="en">
<head>
    <link href="https://fonts.googleapis.com/css?family=Amatic+SC|Caveat|Marck+Script" rel="stylesheet">
    <link rel="stylesheet" type="text/css" href="css/menu.css"/>
    <%@ include file="mainMenu/styles.jsp" %>
    <link rel="stylesheet" type="text/css" href="css/game.css"/>

    <style>
        .chatFormContainer{
            left: 0px;
            width: 100%;
            height: 100%;
            background-color: black;
        }
    </style>
</head>
<body onload="new GAME.Tavern('<%=SecurityContextHolder.getContext().getAuthentication().getName()%>').start();">
<div class="mainContainer">
    <table class="mainContainer">
        <tr style="height: 30px">
            <td>
                <%@ include file="mainMenu/menu.jsp" %>
            </td>
        </tr>
        <tr>
            <td id="containerForTavern" class="chatFormContainer">
                <%@ include file="templates/tavern/chatForm.jsp" %>
            </td>
        </tr>
    </table>
</div>

<script src="js/jquery-3.3.1.js"></script>
<script src="js/core/defineGameGlobal.js"></script>
<script src="js/core/HtmlLockScreenCursor.js"></script>
<%@ include file="common/wsImport.jsp" %>

<script src="js/core/Utils.js"></script>
<script src="js/api/ApiRestClient.js"></script>
<script src="js/tavern/ChatForm.js"></script>
<script src="js/tavern/Tavern.js"></script>
</body>

</html>
