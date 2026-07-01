package com.medicore.backend.service;

import com.medicore.backend.model.User;
import com.medicore.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public User register(User newUser) {
        if (userRepository.findByUsername(newUser.getUsername()).isPresent()) {
            throw new RuntimeException("Username already exists!");
        }

        // Force a default role if none is provided
        if (newUser.getRole() == null || newUser.getRole().isEmpty()) {
            newUser.setRole("Pharmacist");
        }

        return userRepository.save(newUser);
    }

    public User login(User loginRequest) {
        Optional<User> existingUser = userRepository.findByUsername(loginRequest.getUsername());

        if (existingUser.isPresent()) {
            if (existingUser.get().getPassword().equals(loginRequest.getPassword())) {
                return existingUser.get();
            } else {
                throw new RuntimeException("Invalid password!");
            }
        }

        throw new RuntimeException("User not found!");
    }
}