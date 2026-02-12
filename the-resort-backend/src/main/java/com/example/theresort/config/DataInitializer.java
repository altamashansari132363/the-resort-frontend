package com.example.theresort.config;

import com.example.theresort.entity.Role;
import com.example.theresort.entity.User;
import com.example.theresort.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            userRepository.findByEmail("admin@theresort.com").ifPresentOrElse(
                    admin -> {
                        admin.setPassword(passwordEncoder.encode("admin123"));
                        userRepository.save(admin);
                        System.out.println("Admin password ensured: admin123");
                    },
                    () -> {
                        User admin = User.builder()
                                .name("Admin User")
                                .email("admin@theresort.com")
                                .password(passwordEncoder.encode("admin123"))
                                .role(Role.ROLE_ADMIN)
                                .build();
                        userRepository.save(admin);
                        System.out.println("Admin user created: admin@theresort.com / admin123");
                    });
        };
    }
}
