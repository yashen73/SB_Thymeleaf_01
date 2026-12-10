package com.example.SB_Thymeleaf_01.Service;

import com.example.SB_Thymeleaf_01.Models.ItemPaymentRequest;
import com.example.SB_Thymeleaf_01.Models.Orders;
import com.example.SB_Thymeleaf_01.Repositories.OrderRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static com.example.SB_Thymeleaf_01.Enums.OrderStatus.*;

@Service
public class OrderService {
    @Autowired
    private OrderRepo orderRepo;
    
    public Orders CreateOrder(ItemPaymentRequest req, String username) {
        String newReference = UUID.randomUUID()
                .toString()
                .replace("-","")
                .substring(0, 12);

        Orders newOrder = new Orders();

        newOrder.setReference(newReference);
        newOrder.setSku(req.getProductid());
        newOrder.setQty(req.getQuantity());
        newOrder.setAmount((long)req.getAmount() * req.getQuantity());
        newOrder.setStaus(PENDING);
        newOrder.setUsername(username);
        newOrder.setUpdatedAt(Instant.now());
        newOrder.setCreatedAt(Instant.now());
        return newOrder;
    }

    public ResponseEntity<?> SaveOrder(Orders order) {
        try {
            orderRepo.save(order);
            return ResponseEntity.accepted().body(order.toString());
        }
        catch (Exception e) {
            return ResponseEntity.internalServerError().body(order.toString());
        }
    }

    public ResponseEntity<?> ShowAllOrders(String username) {
        try {
            List<Orders> orders = orderRepo.findAllByUsername(username);
            return ResponseEntity.status(200).body(orders);
        }
        catch (NullPointerException e){
            return ResponseEntity.status(200).body(null);
        }catch(Exception e) {
            return ResponseEntity.internalServerError().body(e);
        }
    }
}
