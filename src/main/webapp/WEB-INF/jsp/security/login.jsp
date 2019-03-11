<form method="POST" action="${contextPath}/signin" class="form-signin">
    <h2 class="form-heading">Log in</h2>

    <div class="form-group ${error != null ? 'has-error' : ''}">
        <span>${msg}</span>
        <input name="username" type="text" class="form-control" placeholder="Username"
               autofocus="true"/>
        <input name="password" type="password" class="form-control" placeholder="Password"/>
        <span>${errorMsg}</span>

        <button class="btn btn-lg btn-primary btn-block" type="submit">Log In</button>
    </div>

</form>