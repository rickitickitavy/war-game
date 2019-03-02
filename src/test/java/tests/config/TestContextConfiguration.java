package tests.config;

import boot.config.DatabaseConfiguration;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.EnableTransactionManagement;

@Configuration
@ComponentScan(basePackages = {"core", "api", "tests"})
@EnableTransactionManagement
@Import(DatabaseConfiguration.class)
@ActiveProfiles("test")
public class TestContextConfiguration {

}
