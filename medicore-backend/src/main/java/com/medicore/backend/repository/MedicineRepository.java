package com.medicore.backend.repository;

import com.medicore.backend.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    // 1. Only fetches items with low stock directly from MySQL
    List<Medicine> findByQuantityLessThan(int quantity);

    // 2. Only fetches the names, ignoring all the heavy data (prices, IDs, etc.)
    @Query("SELECT m.name FROM Medicine m")
    List<String> findAllMedicineNames();

    // 3. Does the total value math instantly inside the database
    @Query("SELECT SUM(m.price * m.quantity) FROM Medicine m")
    Double calculateTotalInventoryValue();
}