// File: src/main/java/com/medicore/backend/repository/BillRepository.java
package com.medicore.backend.repository;

import com.medicore.backend.model.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BillRepository extends JpaRepository<Bill, String> {
    // Notice we use <Bill, String> because the Primary Key (INV-1234) is a String
}