package boot.config.security;

import core.security.UserDetailsServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;

import javax.sql.DataSource;
import java.util.Map;

/**
 * Веб безопасность спринговая
 */
@EnableWebSecurity
@Controller
public class SecurityConfig extends WebSecurityConfigurerAdapter {

  @Autowired
  DataSource dataSource;

  @Override
  protected void configure(HttpSecurity http) throws Exception {
    http
//            .addFilterBefore(new BaseAuthenticationFilter(),
//                    UsernamePasswordAuthenticationFilter.class)
            .authorizeRequests()
            .antMatchers("/css/**", "/forum/**", "/static/js/**", "/index.*").permitAll()
            .antMatchers("/game/**").hasRole("USER")
            .and()
            .formLogin()
            .loginPage("/login").loginProcessingUrl("/signin")
            .usernameParameter("username").passwordParameter("password")
//            .failureUrl("/login-error?error=true")
            .and().logout().permitAll()
            .and().csrf().disable();
  }

  @Bean
  @Override
  public UserDetailsService userDetailsService(){
    return new UserDetailsServiceImpl();
  }

  @RequestMapping(value = {"/login"}, method = RequestMethod.GET)
  public String processLoginForm(Map<String, Object> model) {
    return "security/login";
  }


}
