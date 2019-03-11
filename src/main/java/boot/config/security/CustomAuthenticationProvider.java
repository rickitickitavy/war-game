package boot.config.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.ArrayList;
import java.util.List;

public class CustomAuthenticationProvider implements AuthenticationProvider {

  @Autowired
  UserDetailsService userDetailsService;

  @Override
  public Authentication authenticate(Authentication authentication)
          throws AuthenticationException {
    String username = authentication.getName();
    UserDetails userDetails =userDetailsService.loadUserByUsername(username);
    if (userDetails == null){
      throw new BadCredentialsException("ПОльзовательили парель не верны.");
    }

    String password = (String) authentication.getCredentials();
    List<GrantedAuthority> grantedAuths = new ArrayList<>();


    //validate and do your additionl logic and set the role type after your validation. in this code i am simply adding admin role type
    grantedAuths.add(new SimpleGrantedAuthority("ROLE_ADMIN"));


    return new UsernamePasswordAuthenticationToken(username, password, grantedAuths);
  }

  @Override
  public boolean supports(Class<?> arg0) {
    return true;
  }
}