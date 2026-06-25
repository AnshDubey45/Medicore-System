package com.medicore.backend.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;
import java.util.List; 

@Entity
@Table(name = "bills")
public class Bill {

    @Id
    @Column(name = "invoice_id", nullable = false)
    private String id;

    @JsonProperty("date")
    @Column(name = "bill_date", nullable = false)
    private String date;

    @Column(nullable = false)
    private String customer;

    @Column(nullable = false)
    private Integer itemsCount;

    @Column(nullable = false)
    private BigDecimal total;

    @Column(nullable = false)
    private String status;

    // ADD THESE 3 LINES: This catches the cart data from React
    @Transient
    private List<ItemDTO> items;

    public Bill() {}

    // --- Add the Getter and Setter for items ---
    public List<ItemDTO> getItems() { return items; }
    public void setItems(List<ItemDTO> items) { this.items = items; }

    // ... (Keep all your other existing getters and setters below)
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getCustomer() { return customer; }
    public void setCustomer(String customer) { this.customer = customer; }
    public Integer getItemsCount() { return itemsCount; }
    public void setItemsCount(Integer itemsCount) { this.itemsCount = itemsCount; }
    public BigDecimal getTotal() { return total; }
    public void setTotal(BigDecimal total) { this.total = total; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}