<%@ page contentType="text/html; charset=UTF-8" %>
<table id="waitForJoinForm" class="challengeToFight">
    <tr class="challengeToFightFormParamRow">
        <td colspan="2">
            <div class="blockHeader">
                Ожидание игроков <span id="waitForJoinCounterField"></span>.
            </div>
            <div class="separator"></div>

        </td>
    </tr>
    <tr class="challengeToFightFormParamRow">
        <td colspan="2" id="joinedPlayersList">
            <select id="mapSelector" class="mapSelector">
            </select>
        </td>
    </tr>
    <tr class="challengeToFightFormParamRow">
        <td class="paramTitle">
            Название игры
        </td>
        <td class="paramValue">
            <input type="text" value="" id="mapInfoGameName" class="field" class="field" style="width: 100%">
        </td>
    </tr>


    <tr class="challengeToFightFormParamRow">
        <td colspan="2">
            <div class="separator"></div>
        </td>
    </tr>
    <tr style="height: 45px">
        <td colspan="2">
            <div class="buttonsChallengesToFightContainer">
                <div class="buttonChallengeToFight" id="buttonWaitForJoinCancel"
                     style="padding-left: 60px">
                    <img src="models/textures/gui/buttons/cancel.png" width="32" height="32"
                         alt="Отмена"/> Отмена
                </div>
            </div>
        </td>
    </tr>
</table>
