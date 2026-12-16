package com.antonywilson.portfolio.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI portfolioOpenApi() {
        return new OpenAPI().info(new Info()
                .title("Antony Wilson S — Portfolio API")
                .version("1.0.0")
                .description("Read-only portfolio content endpoints plus a validated contact endpoint.")
                .contact(new Contact()
                        .name("Antony Wilson S")
                        .email("antonywilson210@gmail.com")
                        .url("https://github.com/AntonyWilson210"))
                .license(new License().name("Portfolio content — all rights reserved")));
    }
}
