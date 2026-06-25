package com.medicore.backend.controller;

import com.medicore.backend.model.User;
import com.medicore.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173"})
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    // 1. REGISTER ENDPOINT
    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody User newUser) {
        // Check if the username is already taken
        if (userRepository.findByUsername(newUser.getUsername()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Username already exists!");
        }

        // Force a default role if none is provided
        if (newUser.getRole() == null || newUser.getRole().isEmpty()) {
            newUser.setRole("Pharmacist");
        }

        userRepository.save(newUser);
        return ResponseEntity.ok("User registered successfully!");
    }

    // 2. LOGIN ENDPOINT
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        Optional<User> existingUser = userRepository.findByUsername(loginRequest.getUsername());

        if (existingUser.isPresent()) {
            // Check if the passwords match (Note: In production, we would use BCrypt hashing here)
            if (existingUser.get().getPassword().equals(loginRequest.getPassword())) {
                return ResponseEntity.ok(existingUser.get());
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid password!");
            }
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found!");
        }
    }
}