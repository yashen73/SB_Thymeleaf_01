package com.example.SB_Thymeleaf_01.Controller.Cart;


import com.example.SB_Thymeleaf_01.Models.Availableitems;
import com.example.SB_Thymeleaf_01.Models.CartItem;
import com.example.SB_Thymeleaf_01.Security.JwtUtil;
import com.example.SB_Thymeleaf_01.Service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/cart")
public class CartController {


    @Autowired
    private CartService cartService;

    private JwtUtil jwtUtil = new JwtUtil();


    @PostMapping("/Add_to_Cart")
    public ResponseEntity<?> AddtoCart( @RequestBody CartItem item){
        System.out.println("\n\n<<<<ADD TO CART>>>> in AddToCart is called....");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Can not catch user");
            }
        String username = authentication.getName();

        try {
            cartService.addItemToCart(item, username);
            return ResponseEntity.ok("Success");
        }catch(Exception e) {
            throw new RuntimeException(e);
        }
    }

    @DeleteMapping("/RemoveFromCart")
    public String RemoveFromCart(){
        try {
            return "Success";
        } catch (RuntimeException e) {
             throw new RuntimeException(e);
        }
    }

    @GetMapping("/ShowCartItems")
    public List<Availableitems> ShowCartItems(@RequestHeader("Authorization-token") String token){
        System.out.println("ShowCartItems is called in cart contorller ....");
        String emailForCartItem =  jwtUtil.extractUsername(token);
        return cartService.getAllItemsInCart(emailForCartItem);
    }

    @GetMapping("/Cart_Health")
    public String CartHealth() {
        System.out.println("Cart Works.....");
        return "Cart Works >>>>>";
    }
}
