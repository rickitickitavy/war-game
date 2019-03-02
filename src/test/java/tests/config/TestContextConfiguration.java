package tests.config;

import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@ComponentScan(basePackages = {"core", "api", "tests"})
@EnableTransactionManagement
@ActiveProfiles("test")
public class TestContextConfiguration {

}
