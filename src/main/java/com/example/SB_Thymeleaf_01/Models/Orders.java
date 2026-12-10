package com.example.SB_Thymeleaf_01.Models;

import com.example.SB_Thymeleaf_01.Enums.OrderStatus;
import jakarta.persistence.*;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;

@Entity
public class Orders {

    @Id
    @GeneratedValue
    @UuidGenerator
    @Column(length = 36, updatable = false, nullable = false)
    private String id;

    @Column(updatable = false, length = 36)
    private String reference;

    @Column(updatable = false)
    private Long sku;

    @Column(updatable = false)
    private String username;

    @Column(updatable = false)
    private long amount;

    @Column(updatable = false)
    private int qty;

    @Column(updatable = true)
    @Enumerated(EnumType.STRING)
    private OrderStatus staus;

    @Column(updatable = false)
    private Instant createdAt;

    @Column(updatable = true)
    private Instant updatedAt;

    public String getId() {
        return id;
    }

    public Long getSku() {
        return sku;
    }

    public void setSku(Long sku) {
        this.sku = sku;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public long getAmount() {
        return amount;
    }

    public void setAmount(long amount) {
        this.amount = amount;
    }

    public int getQty() {
        return qty;
    }

    public void setQty(int qty) {
        this.qty = qty;
    }

    public OrderStatus getStaus() {
        return staus;
    }

    public void setStaus(OrderStatus staus) {
        this.staus = staus;
    }

    public String getReference() {
        return reference;
    }

    public void setReference(String reference) {
        this.reference = reference;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Instant createdAt) {
        this.createdAt = createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }

    @Override
    public String toString() {
        return "Orders{" +
                "id='" + id + '\'' +
                ", reference='" + reference + '\'' +
                ", sku=" + sku +
                ", username='" + username + '\'' +
                ", amount=" + amount +
                ", qty=" + qty +
                ", staus=" + staus +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}
