package com.medicore.backend.config;

import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DatabaseSeeder {

    @Bean
    CommandLineRunner initDatabase(MedicineRepository repository) {
        return args -> {

            // FIX: Only run this seeder if the database is completely empty!
            if (repository.count() == 0) {

                Medicine m1 = new Medicine();
                m1.setName("NeuroBoost 500mg");
                m1.setManufacturer("Apex Labs");
                m1.setBatch("ANSH-101");
                m1.setExpiry("2028-05-20");
                m1.setPrice(new BigDecimal("120.50"));
                m1.setQuantity(250);
                m1.setSold(125);

                Medicine m2 = new Medicine();
                m2.setName("CardioGuard");
                m2.setManufacturer("Zenith Pharma");
                m2.setBatch("HRSH-202");
                m2.setExpiry("2027-11-15");
                m2.setPrice(new BigDecimal("85.00"));
                m2.setQuantity(5);
                m2.setSold(480);

                Medicine m3 = new Medicine();
                m3.setName("ImmunoShield Complex");
                m3.setManufacturer("Vitality Inc.");
                m3.setBatch("NRJ-303");
                m3.setExpiry("2029-01-10");
                m3.setPrice(new BigDecimal("45.75"));
                m3.setQuantity(500);
                m3.setSold(85);

                Medicine m4 = new Medicine();
                m4.setName("OptiVision Drops");
                m4.setManufacturer("ClearSight Co.");
                m4.setBatch("OPT-404");
                m4.setExpiry("2026-08-30");
                m4.setPrice(new BigDecimal("210.00"));
                m4.setQuantity(42);
                m4.setSold(210);

                repository.saveAll(List.of(m1, m2, m3, m4));
                System.out.println("✅ Imaginary Medicine Data Successfully Seeded into Database!");
            } else {
                System.out.println("✅ Existing data found. Bypassing Database Seeder.");
            }
        };
    }
}