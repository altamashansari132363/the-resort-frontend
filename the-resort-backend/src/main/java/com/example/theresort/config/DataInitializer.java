package com.example.theresort.config;

import com.example.theresort.entity.Role;
import com.example.theresort.entity.User;
import com.example.theresort.entity.ResortPackage;
import com.example.theresort.repository.UserRepository;
import com.example.theresort.repository.ResortPackageRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository,
            ResortPackageRepository packageRepository,
            PasswordEncoder passwordEncoder) {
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

            if (packageRepository.count() == 0) {
                packageRepository.save(new ResortPackage(null, "One Day Package",
                        "Breakfast/ Tea/ Coffee, Lunch (Veg/Non-Veg), Evening Tea/ Coffee, Child age 3 to 7 Yrs ₹400",
                        700.0, "One Day", "/section1.jpg"));
                packageRepository.save(new ResortPackage(null, "Over Night Package",
                        "Breakfast/ Tea/ Coffee, Lunch (Veg/Non-Veg), Evening Tea/ Coffee, Child age 3 to 7 Yrs ₹700",
                        1400.0, "Over Night", "/section1.jpg"));
                packageRepository.save(new ResortPackage(null, "Couple Package (Non Ac)",
                        "Breakfast/ Tea/ Coffee, Lunch (Veg/Non-Veg), Evening Tea/ Coffee", 2200.0, "Non Ac Room",
                        "/section1.jpg"));
                packageRepository.save(new ResortPackage(null, "Couple Package (Ac)",
                        "Breakfast/ Tea/ Coffee, Lunch (Veg/Non-Veg), Evening Tea/ Coffee", 2700.0, "Ac Room",
                        "/section1.jpg"));
                System.out.println("Default packages initialized.");
            }
        };
    }
}
