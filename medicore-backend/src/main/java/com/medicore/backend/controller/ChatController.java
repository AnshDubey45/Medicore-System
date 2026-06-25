package com.medicore.backend.controller;

import com.medicore.backend.model.Bill;
import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.BillRepository;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = {"http://localhost:5173"})
public class ChatController {

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private BillRepository billRepository;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @PostMapping
    public Map<String, String> chatWithAI(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");

        // 1. OPTIMIZED INVENTORY CONTEXT
        List<Medicine> allMeds = medicineRepository.findAll();

        String lowStockMeds = allMeds.stream()
                .filter(m -> m.getQuantity() < 10)
                .map(m -> m.getName() + " (" + m.getQuantity() + " left)")
                .collect(Collectors.joining(", "));
        if (lowStockMeds.isEmpty()) lowStockMeds = "Inventory is healthy.";

        // NEW: Create a lightweight catalog of just the names of the medicines you carry
        // This lets the AI know exactly what you have in stock to recommend!
        String storeCatalog = allMeds.stream()
                .map(Medicine::getName)
                .collect(Collectors.joining(", "));

        double totalInventoryValue = allMeds.stream()
                .mapToDouble(m -> m.getPrice().doubleValue() * m.getQuantity())
                .sum();

        // 2. OPTIMIZED SALES CONTEXT
        List<Bill> allBills = billRepository.findAll();

        long totalOrders = allBills.size();
        double totalRevenue = allBills.stream()
                .mapToDouble(b -> b.getTotal().doubleValue())
                .sum();

        // 3. THE HYBRID SYSTEM PROMPT
        String systemPrompt = "You are the AI Assistant for our Medical Store Inventory & Billing System. " +
                "You have dual capabilities: analyzing live store data AND providing pharmacological advice. " +
                "LIVE SYSTEM DATA: Low Stock Alerts: " + lowStockMeds + ". Revenue: Rs " + totalRevenue + ". " +
                "OUR STORE CATALOG (Medicines we carry): " + storeCatalog + ". " +
                "RULES: " +
                "1. If asked about stock, revenue, or finances, use the LIVE SYSTEM DATA. " +
                "2. If asked about medical symptoms, alternative medicines, or generic substitutes, use your medical knowledge. " +
                "PRIORITIZE recommending medicines that exist in OUR STORE CATALOG if they match the symptoms. " +
                "3. If asked about restocking, suggest standard industry quantities based on the severity of the low stock. " +
                "4. Always add a short disclaimer that you are an AI and the customer should consult a doctor if giving medical advice. " +
                "5. Keep answers concise, professional, and do not use markdown formatting. " +
                "USER QUERY: " + userMessage;

        // 4. SEND TO GEMINI API
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=" + geminiApiKey;

        // Use Java Maps to safely build the JSON
        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", systemPrompt);

        Map<String, Object> partsMap = new HashMap<>();
        partsMap.put("parts", Collections.singletonList(textPart));

        Map<String, Object> requestBodyMap = new HashMap<>();
        requestBodyMap.put("contents", Collections.singletonList(partsMap));

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        // Pass the Map directly into the HttpEntity
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBodyMap, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);

            Map<String, Object> body = response.getBody();
            List<Map<String, Object>> candidates = (List<Map<String, Object>>) body.get("candidates");
            Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
            List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
            String aiReply = (String) parts.get(0).get("text");

            return Collections.singletonMap("reply", aiReply);

        } catch (Exception e) {
            e.printStackTrace();
            return Collections.singletonMap("reply", "I am having trouble connecting to the neural network right now.");
        }
    }
}