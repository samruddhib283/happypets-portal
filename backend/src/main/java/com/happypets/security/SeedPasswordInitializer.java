package com.happypets.security;

import com.happypets.entity.User;
import com.happypets.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class SeedPasswordInitializer implements CommandLineRunner {

    private static final String DEFAULT_DEV_PASSWORD = "Password@123";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public SeedPasswordInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        List<User> users = userRepository.findAll();

        for (User user : users) {
            String currentHash = user.getPasswordHash();
            if (!isBcryptHash(currentHash)) {
                user.setPasswordHash(passwordEncoder.encode(DEFAULT_DEV_PASSWORD));
                userRepository.save(user);
                System.out.println("[HappyPets Seed] Updated BCrypt password for: " + user.getEmail());
            }
        }
    }

    private boolean isBcryptHash(String value) {
        if (value == null || value.length() != 60) {
            return false;
        }
        return value.startsWith("$2a$") || value.startsWith("$2b$") || value.startsWith("$2y$");
    }
}