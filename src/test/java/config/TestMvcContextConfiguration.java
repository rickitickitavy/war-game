package config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@ComponentScan(basePackages = {"core", "api", "web", "boot.config.security", "tests"})
@EnableTransactionManagement
@ActiveProfiles("test")
//@Import({MvcConfiguration.class})
public class TestMvcContextConfiguration {

}
