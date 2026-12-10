package com.example.SB_Thymeleaf_01.Models;

import lombok.Data;

@Data
public class ItemPaymentRequest {

        private Long productid;
        private int quantity;
        private Long amount;
        private String size;

        public Long getProductid() {
            return productid;
        }

        public void setProductid(Long productid) {
            this.productid = productid;
        }

        public int getQuantity() {
            return quantity;
        }

        public void setQuantity(int quantity) {
            this.quantity = quantity;
        }

        public float getAmount() {
            return amount;
        }

        public void setAmount(Long amount) {
            this.amount = amount;
        }

        public String getSize() {
           return size;
        }

        public void setSize(String size) {
            this.size = size;
        }

    @Override
    public String toString() {
        return "ItemPaymentRequest{" +
                "productid=" + productid +
                ", quantity=" + quantity +
                ", amount=" + amount +
                ", size='" + size + '\'' +
                '}';
    }

}
