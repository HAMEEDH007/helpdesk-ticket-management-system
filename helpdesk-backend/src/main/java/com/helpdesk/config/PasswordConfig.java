
package com.helpdesk.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.boot.CommandLineRunner;

@Configuration
public class PasswordConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CommandLineRunner generatePasswordHash(
            PasswordEncoder passwordEncoder) {

        return args -> {
            System.out.println(
                    "BCrypt Hash: " +
                            passwordEncoder.encode("Employee@123")
            );
        };
    }
}
