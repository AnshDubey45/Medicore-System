package com.medicore.backend.model;

public class ItemDTO {

    private Long id;
    private String name;
    private Double price;
    private Integer qty;

    // --- Empty Constructor ---
    public ItemDTO() {}

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Integer getQty() { return qty; }
    public void setQty(Integer qty) { this.qty = qty; }
}