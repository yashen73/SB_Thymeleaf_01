package com.example.SB_Thymeleaf_01.Controller.Admin;

import com.example.SB_Thymeleaf_01.Config.Password_Configuration;
import com.example.SB_Thymeleaf_01.Security.JwtUtil;
import com.example.SB_Thymeleaf_01.Service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.net.http.HttpResponse;


@Controller
@RequestMapping("/admin_portal")
public class AdminController {

    @Autowired
    public AdminService adminLoginService;
    @Autowired
    private Password_Configuration passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;

    @GetMapping("/AdminLogin")
    public String AdminLogin(){
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN LOGIN PAGE IS CALLING ..... ");
        System.out.println("AdminLogin Page is directly called.");
        return "AdminLogin";
    }

    @GetMapping("/AdminDashboard")
    public String AdmiDashboard(Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN DASHBOARD IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }
        System.out.println(authentication.getName());
        String username = authentication.getName();
        model.addAttribute("username", username);
        return "admin_portal/Dashboard";
    }


    @GetMapping("/Customers")
    public String Customers(Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN CUSTOMER PAGE IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }

        String username = authentication.getName();
        model.addAttribute("username", username);
        return "admin_portal/Customers";
    }

    @GetMapping("/Items")
    public String Items( Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN ITEMS PAGE IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }

        String username = authentication.getName();
        model.addAttribute("username", username);
        return "admin_portal/Items";
    }

    @GetMapping("/Orders")
    public String Orders( Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN ORDERS PAGE IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }

        String username = authentication.getName();
        model.addAttribute("username", username);
        return  "admin_portal/Orders";
    }

    @GetMapping("/CompanyDetails")
    public String CompanyDetails( Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN COMPANY DETAILS PAGE IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }

        String username = authentication.getName();
        model.addAttribute("username", username);
        return  "admin_portal/CompanyDetails";
    }

    @GetMapping("/Admins")
    public String Admins( Model model) {
        System.out.println("\n<<<<  Admin Portal >>>> ADMIN ADMINS PAGE IS CALLING ..... ");

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || "anonymousUser".equals(authentication.getName())) {
            return "redirect:/admin_portal/AdminLogin";
        }

        String username = authentication.getName();
        model.addAttribute("username", username);
        return  "admin_portal/Admins";
    }

}
