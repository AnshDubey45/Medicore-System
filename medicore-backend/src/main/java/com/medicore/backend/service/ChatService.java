package com.medicore.backend.service;

import com.medicore.backend.model.Medicine;
import com.medicore.backend.repository.BillRepository;
import com.medicore.backend.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ChatService {

    @Autowired
    private MedicineRepository medicineRepository;

    @Autowired
    private BillRepository billRepository;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    public String generateAiResponse(String userMessage) {
        // 1. OPTIMIZED INVENTORY CONTEXT (Calculated in MySQL)
        List<Medicine> lowStockList = medicineRepository.findByQuantityLessThan(10);
        String lowStockMeds = lowStockList.isEmpty()
                ? "Inventory is healthy."
                : lowStockList.stream()
                .map(m -> m.getName() + " (" + m.getQuantity() + " left)")
                .collect(Collectors.joining(", "));

        List<String> catalogList = medicineRepository.findAllMedicineNames();
        String storeCatalog = String.join(", ", catalogList);

        Double inventoryValueRaw = medicineRepository.calculateTotalInventoryValue();
        double totalInventoryValue = (inventoryValueRaw != null) ? inventoryValueRaw : 0.0;

        // 2. OPTIMIZED SALES CONTEXT (Calculated in MySQL)
        long totalOrders = billRepository.count();
        Double revenueRaw = billRepository.calculateTotalRevenue();
        double totalRevenue = (revenueRaw != null) ? revenueRaw : 0.0;

        // 3. THE HYBRID SYSTEM PROMPT
        String systemPrompt = "You are the Al Assistant for our Medical Store Inventory & Billing System. " +
                "You have dual capabilities: analyzing live store data AND providing pharmacological advice. " +
                "LIVE SYSTEM DATA: Low Stock Alerts: " + lowStockMeds + ". Revenue: Rs " + totalRevenue + ". " +
                "OUR STORE CATALOG (Medicines we carry): " + storeCatalog + ". " +
                "RULES: " +
                "1. If asked about stock, revenue, or finances, use the LIVE SYSTEM DATA. " +
                "2. If asked about medical symptoms, alternative medicines, or generic substitutes, use your medical knowledge. " +
                "PRIORITIZE recommending medicines that exist in OUR STORE CATALOG if they match the symptoms. " +
                "3. If asked about restocking, suggest standard industry quantities based on the severity of the low stock. " +
                "4. Always add a short disclaimer that you are an Al and the customer should consult a doctor if giving medical advice. " +
                "5. Keep answers concise, professional, and do not use markdown formatting. " +
                "USER QUERY: " + userMessage;

        // 4. SEND TO GEMINI API
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=" + geminiApiKey;

        Map<String, Object> textPart = new HashMap<>();
        textPart.put("text", systemPrompt);
        Map<String, Object> partsMap = new HashMap<>();
        partsMap.put("parts", Collections.singletonList(textPart));

        Map<String, Object> requestBodyMap = new HashMap<>();
        requestBodyMap.put("contents", Collections.singletonList(partsMap));

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBodyMap, headers);

        int maxRetries = 3;
        int retryCount = 0;
        long waitTime = 1000;

        while (retryCount < maxRetries) {
            try {
                ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
                Map<String, Object> body = response.getBody();
                List<Map<String, Object>> candidates = (List<Map<String, Object>>) body.get("candidates");
                Map<String, Object> content = (Map<String, Object>) candidates.get(0).get("content");
                List<Map<String, Object>> parts = (List<Map<String, Object>>) content.get("parts");
                return (String) parts.get(0).get("text");

            } catch (org.springframework.web.client.HttpServerErrorException e) {
                if (e.getStatusCode() == HttpStatus.SERVICE_UNAVAILABLE) {
                    retryCount++;
                    System.out.println("Gemini API overloaded. Retrying... Attempt " + retryCount);
                    if (retryCount >= maxRetries) {
                        return "The Al server is currently experiencing extremely high global demand. Please wait a moment and try asking again.";
                    }
                    try {
                        Thread.sleep(waitTime);
                        waitTime *= 2;
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                    }
                } else {
                    e.printStackTrace();
                    return "The Al service encountered an internal error. Please try again later.";
                }
            } catch (Exception e) {
                e.printStackTrace();
                return "I am having trouble connecting to the network right now. Please verify your connection.";
            }
        }
        return "The request timed out.";
    }
}