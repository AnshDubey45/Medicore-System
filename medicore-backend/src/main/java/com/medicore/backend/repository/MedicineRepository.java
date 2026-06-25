// File: src/main/java/com/medicore/backend/repository/MedicineRepository.java
package com.medicore.backend.repository;

import com.medicore.backend.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {
    // JpaRepository gives us save(), findAll(), and deleteById() automatically.
    // No implementation code is needed here!
}
