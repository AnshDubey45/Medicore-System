package com.medicore.backend.service;

import com.medicore.backend.model.Bill;
import com.medicore.backend.model.ItemDTO;
import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.BillRepository;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class BillService {

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private MedicineRepository medicineRepository;

    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }

    @Transactional // The transactional annotation moves to the service layer
    public Bill createBill(Bill bill) {
        if (bill.getItems() != null) {
            for (ItemDTO item : bill.getItems()) {
                Medicine med = medicineRepository.findById(item.getId())
                        .orElseThrow(() -> new RuntimeException("Medicine not found in database: " + item.getName()));

                med.setQuantity(med.getQuantity() - item.getQty());

                int currentSold = med.getSold() != null ? med.getSold() : 0;
                med.setSold(currentSold + item.getQty());

                medicineRepository.save(med);
            }
        }
        return billRepository.save(bill);
    }
}