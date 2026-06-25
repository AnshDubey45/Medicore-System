package com.medicore.backend.repository;

import com.medicore.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Custom query to find a user during the login process
    Optional<User> findByUsername(String username);
}