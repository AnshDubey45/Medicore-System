// File: src/main/java/com/medicore/backend/controller/MedicineController.java
package com.medicore.backend.controller;

import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = {"http://localhost:5173"})
public class MedicineController {

    @Autowired
    private MedicineRepository medicineRepository;

    // 1. GET METHOD: React calls this to load the Inventory Table
    @GetMapping
    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    // 2. POST METHOD: React calls this from the "Add Medicine" modal
    @PostMapping
    public Medicine createMedicine(@RequestBody Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    // 3. DELETE METHOD: React calls this when clicking the trash can icon
    @DeleteMapping("/{id}")
    public void deleteMedicine(@PathVariable Long id) {
        medicineRepository.deleteById(id);
    }
}