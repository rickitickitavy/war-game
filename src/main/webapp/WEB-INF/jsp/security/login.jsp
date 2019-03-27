<!DOCTYPE html>
<%@ page contentType="text/html; charset=UTF-8"%>
<%@ taglib prefix="spring" uri="http://www.springframework.org/tags" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html;charset=UTF-8">
    <style>
        .mainContainer {
            width: 100%;
            height: 100%;
            background-color: white;
        }

        .loginFormContainer {
            width: 560px;
            height: 280px;
            background-color: #f2f2af;
            round-clip: 3px;
            position: absolute;
            left: 50%;
            top: 50%;
            margin-left: -280px;
            margin-top: -200px;
            padding: 10px;
            border-radius: 15px;
            box-shadow: 10px 10px 5px #b4b4b4;
        }

        .loginFormTable {
            width: 100%;
            height: 100%;
            /*margin: 10px;*/

            /*background-color: #1b6d85;*/
        }

        .loginFormHeader {
            height: 60px;
            /*background-color: #2b669a;*/
            text-align: center;
            font-size: 32px;

        }

        .loginFormFieldTitle {
            width: 200px;
            font-size: 25px;
        }

        .loginFormFieldButtonContainer{
            height: 80px;
        }

        .loginFormFieldSeparator{
            height: 20px;
        }

        .resetPasswordButton{
            width: 180px;
        }

        .registerButton{
            width: 140px;
        }

        .loginButton{
            width: 150px;
        }

        .button{
            height: 30px;
            font-size: 20px;
            border-radius: 7px;
            margin-left: 20px;
        }

        input{
            height: 30px;
            width: 380px;
            font-size: 25px;
        }

        html, body {
            height: 100%;
            margin: 0;
            padding: 0;
        }
    </style>
</head>
<body>

<div class="mainContainer">
    <div class="loginFormContainer">
        <form method="POST" action="${contextPath}/signin" class="form-signin">
            <table class="loginFormTable">
                <tr>
                    <td colspan="2" class="loginFormHeader">
                        Вход
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <span>${msg}</span>

                    </td>
                </tr>
                <tr class="loginFormFieldSeparator">
                    <td colspan="2">
                    </td>
                </tr>
                <tr>
                    <td class="loginFormFieldTitle">
                        Логин :
                    </td>
                    <td>
                        <input name="username" type="text" class="form-control" placeholder="Username"
                               autofocus="true"/>
                    </td>
                </tr>
                <tr class="loginFormFieldSeparator">
                    <td colspan="2">
                    </td>
                </tr>
                <tr>
                    <td class="loginFormFieldTitle">
                        Пароль :
                    </td>
                    <td>
                        <input name="password" type="password" class="form-control" placeholder="Password"/>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <span>${errorMsg}</span>

                    </td>
                </tr>
                <tr class="loginFormFieldButtonContainer">
                    <td colspan="2">
                        <button class="resetPasswordButton button" type="button">забыли пароль?</button>
                        <button class="button registerButton" type="button">Регистрация</button>
                        <button class="button loginButton" type="submit">Войти</button>
                    </td>
                </tr>
            </table>
        </form>
    </div>
</div>
</body>

</html>


