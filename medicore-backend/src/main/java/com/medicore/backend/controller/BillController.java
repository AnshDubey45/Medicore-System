package com.medicore.backend.controller;

import com.medicore.backend.model.Bill;
import com.medicore.backend.model.ItemDTO;
import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.BillRepository;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin(origins = {"http://localhost:5173"})
public class BillController {

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    // GET: Load all past transactions for the React dashboard
    @GetMapping
    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    // POST: Process a new checkout transaction from the Billing page
    @PostMapping
    @Transactional // Ensures that if inventory deduction fails, the bill isn't saved either
    public Bill createBill(@RequestBody Bill bill) {

        // 1. Check if the React frontend sent cart items in the payload
        if (bill.getItems() != null) {

            // 2. Loop through every item in the shopping cart
            for (ItemDTO item : bill.getItems()) {

                // 3. Find that specific medicine in the MySQL database
                Medicine med = medicineRepository.findById(item.getId())
                        .orElseThrow(() -> new RuntimeException("Medicine not found in database: " + item.getName()));

                // 4. Deduct the purchased quantity from the current stock
                med.setQuantity(med.getQuantity() - item.getQty());

                // 5. Increase the "Sold" counter for your Recharts Top Selling dashboard
                int currentSold = med.getSold() != null ? med.getSold() : 0;
                med.setSold(currentSold + item.getQty());

                // 6. Save the updated medicine math permanently into MySQL
                medicineRepository.save(med);
            }
        }

        // 7. Finally, save the official receipt/bill into the database
        return billRepository.save(bill);
    }
}