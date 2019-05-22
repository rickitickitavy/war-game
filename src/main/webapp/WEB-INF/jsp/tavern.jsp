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

        .mapSelector {
            width: 100%;
            background-color: black;
            color: white;
            font-size: 16px;
            height: 26px;
        }

        .separator {
            background-color: orange;
            height: 2px;
            margin-top: 6px;
            margin-bottom: 6px;
        }

        .blockHeader {
            width: 100%;
            background-color: black;
            color: orange;
            font-size: 18px;
            text-align: center;
            margin-top: 10px;
        }

        .paramTitle {
            color: yellow;
            padding-left: 10px;
            width: 270px;
        }

        .paramValue {
            padding-right: 10px;
            color: white;
        }

        .field {
            width: 50px;
            background-color: black;
            color: white;
        }

        .challengeToFightFormParamRow{
            height: 20px;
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
                    <tr class="challengeToFightFormParamRow">
                        <td colspan="2">
                            <div class="blockHeader">
                                Вызов на бой.
                            </div>
                            <div class="separator"></div>

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Карта
                        </td>
                        <td class="paramValue">
                            <select id="mapSelector" class="mapSelector">
                            </select>
                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td colspan="2">
                            <div class="separator"></div>
                            <div class="blockHeader">
                                Параметры карты
                            </div>

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Описание
                        </td>
                        <td id="mapInfoDescription" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Кол-во игроков
                        </td>
                        <td id="mapInfoPlayersCount" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Размер карты
                        </td>
                        <td id="mapInfoMapSize" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Размер воинов
                        </td>
                        <td id="mapInfoUnitSize" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td colspan="2">
                            <div class="blockHeader">
                                Артефакты
                            </div>
                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Доступно сразу
                        </td>
                        <td id="mapInfoArtifactAvailableAtStart" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td class="paramTitle">
                            Открытие новых после кругов
                        </td>
                        <td id="mapInfoArtifactExtendsAtRounds" class="paramValue">

                        </td>
                    </tr>
                    <tr class="challengeToFightFormParamRow">
                        <td colspan="2">
                            <div class="blockHeader">
                                Расширенные настройки
                                <span style="cursor: pointer; margin-left: 30px;"
                                      id="buttonExtendedMapSettings"
                                      onclick="__hideShowAdditionalSettings__();">v</span>
                            </div>
                        </td>
                    </tr>
                    <tr id="addRow1" class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Кол-во воинов на игрока
                        </td>
                        <td class="paramValue">
                            <select id="mapInfoStartWarriorsCount" class="field">
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option selected value="8">8</option>
                                <option value="9">9</option>
                                <option value="10">10</option>
                                <option value="11">11</option>
                                <option value="12">12</option>
                                <option value="13">13</option>
                                <option value="14">14</option>
                            </select>
                        </td>
                    </tr>
                    <tr id="addRow2"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Можно призвать воинов
                        </td>
                        <td class="paramValue">
                            <select id="mapInfoSummonedWarriorsCount" class="field">
                                <option value="1">1</option>
                                <option selected value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                            </select>

                        </td>
                    </tr>
                    <tr id="addRow3"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Кол-во воинов, перемещаемых за ход
                        </td>
                        <td class="paramValue">
                            <select id="mapInfoMovesCountPerTurn" class="field">
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option selected value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                <option value="6">6</option>
                                <option value="7">7</option>
                                <option value="8">8</option>
                                <option value="9">9</option>
                            </select>
                        </td>
                    </tr>
                    <tr id="addRow4"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Начальное кол-во манны
                        </td>
                        <td class="paramValue">
                            <input type="text" value="50" id="mapInfoStartManna" class="field">
                        </td>
                    </tr>
                    <tr id="addRow5"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Максимальное кол-во манны
                        </td>
                        <td class="paramValue">
                            <input type="text" value="200" id="mapInfoMaxManna" class="field">
                        </td>
                    </tr>
                    <tr id="addRow6"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Восстановление манны за ход
                        </td>
                        <td class="paramValue">
                            <input type="text" value="2" id="mapInfoRestorationManna" class="field">
                        </td>
                    </tr>
                    <tr id="addRow7"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Максимальная длительность хода (сек)
                        </td>
                        <td class="paramValue">
                            <input type="text" value="0" id="mapInfoMaxPlayerRoundTimeSec" class="field">
                        </td>
                    </tr>
                    <tr id="addRow8"  class="challengeToFightFormParamRow" style="display: none">
                        <td class="paramTitle">
                            Размер воина (мм)
                        </td>
                        <td class="paramValue">
                            <input type="text" value="0" id="mapInfoNewUnitSizeMm" class="field">
                        </td>
                    </tr>

                    <tr class="challengeToFightFormParamRow">
                        <td colspan="2">
                            <div class="separator"></div>
                            <div class="blockHeader">
                                Набор отряда
                            </div>

                        </td>
                    </tr>

                    <tr>
                        <td colspan="2"></td>
                    </tr>

                    <script language="JavaScript">
                        function __hideShowAdditionalSettings__() {
                            if (document.getElementById("buttonExtendedMapSettings").expanded) {
                                // надо свернуть
                                var displayType = "none";
                                var index = 8;
                                var step = -1;
                            } else {
                                var displayType = null;
                                var index = 1;
                                var step = 1;
                            }
                            var stepsCount = 8;

                            const doNextRow = function () {
                                if (stepsCount--) {
                                    document.getElementById("addRow" + index).style.display = displayType;
                                    index += step;
                                    window.setTimeout(doNextRow, 15);
                                } else {
                                    document.getElementById("buttonExtendedMapSettings").expanded = !document.getElementById("buttonExtendedMapSettings").expanded;
                                    document.getElementById("buttonExtendedMapSettings").innerHTML = document.getElementById("buttonExtendedMapSettings").expanded
                                        ? "^" : "v";
                                }
                            }.bind(this);
                            window.setTimeout(doNextRow, 30);
                        }

                        document.getElementById("buttonExtendedMapSettings").expanded = false;

                    </script>

                    <tr style="height: 45px">
                        <td colspan="2">
                            <div class="buttonsChallengesToFightContainer">
                                <div class="buttonChallengeToFight" id="buttonChallengeToFightOk">
                                    <img src="models/textures/gui/buttons/ok.png" width="32" height="32"
                                         alt="Бросить вызов"/> Бросить вызов
                                </div>
                                <div class="buttonChallengeToFight" id="buttonChallengeToFightCancel"
                                     style="padding-left: 80px">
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
