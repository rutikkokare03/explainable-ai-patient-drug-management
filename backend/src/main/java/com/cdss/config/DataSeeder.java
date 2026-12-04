package com.cdss.config;

import com.cdss.model.Role;
import com.cdss.model.User;
import com.cdss.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

/**
 * Creates the first admin account on startup so you can log in and create everyone else.
 * Change this password after first login (development default only).
 */
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedAdmin(UserRepository users, PasswordEncoder encoder) {
        return args -> {
            if (!users.existsByEmail("admin@hospital.local")) {
                users.save(new User("System Admin", "admin@hospital.local",
                        encoder.encode("Admin@12345"), Role.ADMIN));
            }
        };
    }
}
