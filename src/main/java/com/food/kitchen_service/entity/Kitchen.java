package com.food.kitchen_service.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "kitchen_orders")
public class Kitchen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long orderId;

    private String item;

    private String status;

    public Kitchen() {
    }

    public Kitchen(Long id, Long orderId, String item, String status) {
        this.id = id;
        this.orderId = orderId;
        this.item = item;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}