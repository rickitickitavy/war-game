package core.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.util.StringUtils;

import java.util.ArrayList;
import java.util.List;

//@Component
public class UserDetailsServiceImpl implements UserDetailsService {
  @Override
  public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
    String[] usernameAndDomain = StringUtils.split(
            username, String.valueOf(Character.LINE_SEPARATOR));
    if (usernameAndDomain == null || usernameAndDomain.length != 2) {
      throw new UsernameNotFoundException("Username and domain must be provided");
    }
    List<GrantedAuthority> auth = new ArrayList<>();
    auth.add(new SimpleGrantedAuthority("ADMIN"));
    User user = new User(username, "1", true, true, true, true
            , auth);//userRepository.findUser(usernameAndDomain[0], usernameAndDomain[1]);
    if (user == null) {
      throw new UsernameNotFoundException(
              String.format("Username not found for domain, username=%s, domain=%s",
                      usernameAndDomain[0], usernameAndDomain[1]));
    }
    return user;
  }

}
