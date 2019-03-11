package boot.config.security;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

public class BaseAuthenticationFilter  extends UsernamePasswordAuthenticationFilter {

  @Override
  public Authentication attemptAuthentication(
          HttpServletRequest request,
          HttpServletResponse response)
          throws AuthenticationException {

    // ...

    UsernamePasswordAuthenticationToken authRequest
            = getAuthRequest(request);
    setDetails(request, authRequest);

    return this.getAuthenticationManager()
            .authenticate(authRequest);
  }

  private UsernamePasswordAuthenticationToken getAuthRequest(
          HttpServletRequest request) {

    String username = obtainUsername(request);
    String password = obtainPassword(request);

    // ...

    String usernameDomain = username.trim();
    return new UsernamePasswordAuthenticationToken(
            usernameDomain, password);
  }

  @Override
  public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain) throws IOException, ServletException {
    super.doFilter(req, res, chain);
  }

  // other methods
}
