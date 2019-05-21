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
        .chatFormContainer {
            left: 0px;
            width: 100%;
            height: 100%;
            background-color: black;
            border-right: 2px solid #303030;
        }

        .blackStyle {
            background-color: black;
            color: orange;
            font-size: 17px;
            font-weight: bold;
        }

        .challengesToFightTable {
            width: 100%;
            height: 100%;
            background-color: black;
        }

        .challengeToFight {
            width: 100%;
            height: 100%;
            background-color: black;
        }

        .buttonsChallengesToFightContainer {
            padding: 3px 30px;
            width: 100%;
            color: orange;
            font-weight: bold;
            font-size: 18px;
            padding-left: 50px;
        }

        .buttonChallengeToFight {
            cursor: pointer;
            float: left;
        }

    </style>
</head>
<body onload="new GAME.Tavern('<%=SecurityContextHolder.getContext().getAuthentication().getName()%>').start();">
<div class="mainContainer">
    <table class="mainContainer">
        <tr style="height: 30px">
            <td colspan="3">
                <%@ include file="mainMenu/menu.jsp" %>
            </td>
        </tr>
        <tr style="height: 25px" class="blackStyle">
            <td style="width: 200px">
                <div style="padding: 3px 60px">
                    Пользователи
                </div>
            </td>
            <td style="border-right: 2px solid #303030;">
                <div style="padding: 3px 90px">
                    Чат
                </div>
            </td>
            <td class>
                <div style="padding: 3px 60px">
                    Вызовы на бой
                </div>
            </td>
        </tr>
        <tr>
            <td id="containerForTavern" colspan="2" class="chatFormContainer">
                <%@ include file="templates/tavern/chatForm.jsp" %>
            </td>
            <td style="width: 300px" id="challengesToFightContainer">
                <table id="challengesToFightForm" class="challengeToFight">
                    <tr>
                        <td>
                            <table>
                                <tr>
                                    <td>

                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr style="height: 45px">
                        <td>
                            <div class="buttonsChallengesToFightContainer">
                                <div class="buttonChallengeToFight" id="buttonChallengeToFightOk">
                                    <img src="models/textures/gui/buttons/ok.png" width="32" height="32"
                                         alt="Бросить вызов"/> Бросить вызов
                                </div>
                                <div class="buttonChallengeToFight" id="buttonChallengeToFightCancel" style="padding-left: 80px">
                                    <img src="models/textures/gui/buttons/cancel.png" width="32" height="32"
                                         alt="Отмена"/> Отмена
                                </div>
                            </div>
                        </td>
                    </tr>
                </table>

                <table class="challengesToFightTable" id="challengesToFightTable">
                    <tr>
                        <td>
                            <table class="challengeToFight" id="challengesToFight">

                            </table>
                        </td>
                    </tr>
                    <tr style="height: 30px">
                        <td>
                            <div class="buttonsChallengesToFightContainer">
                                <div id="buttonChallengeToFight" class="buttonChallengeToFight">
                                    <img src="models/textures/gui/buttons/crossedOverSwords.png" width="32" height="32"
                                         alt="Бросить вызов"/> Бросить вызов
                                </div>
                            </div>
                        </td>
                    </tr>
                </table>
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
