package com.medicore.backend.repository;

import com.medicore.backend.model.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface BillRepository extends JpaRepository<Bill, String> {

    // Does the revenue math instantly inside the database
    @Query("SELECT SUM(b.total) FROM Bill b")
    Double calculateTotalRevenue();
}