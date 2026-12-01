package com.example.SB_Thymeleaf_01.Controller.Customer;

import com.example.SB_Thymeleaf_01.Models.Availableitems;
import com.example.SB_Thymeleaf_01.Models.Customer;
import com.example.SB_Thymeleaf_01.Security.Remember_me;
import com.example.SB_Thymeleaf_01.Service.*;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.ModelAndView;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.Duration;

@Controller
public class CustomerController {

    @Autowired
    private CustomerSerivce custormerService;
    @Autowired
    private LoginService loginservice;
    @Autowired
    private RegisterCustomer registercustomer;
    @Autowired
    private ItemsService findAnyItem;
    @Autowired
    private CartService serviceforCart;
    @Autowired
    private Remember_me rememberMe;

    public CustomerController(CustomerSerivce service){
        this.custormerService = service;
    }

    @RequestMapping("/")
    public ModelAndView index(HttpServletResponse response){
        System.out.println("index page is calling...");
        String remember_me_token = rememberMe.generateOpaqueToken();
        Cookie cookie = new Cookie("remember_me", remember_me_token);
        cookie.setPath("/");
        cookie.setMaxAge(5 * 24 * 60* 60);
        response.addCookie(cookie);
        return new ModelAndView("index");
    }

    @GetMapping("/index")
    public String indexafterlogin(){
        return "index";
    }

    @RequestMapping("/CustomerSignup")
    public String CustomerSignup(){
        System.out.println("Customer Sign Up is loaded ...");
        return "CustomerSignup";
    }

    @PostMapping("/signup")
    public String save(@ModelAttribute Customer customer, Model model, RedirectAttributes redirectAttributes){
        System.out.println("sign up is called  . . . .");
        String regsitrationResult =registercustomer.register(customer);

        if(regsitrationResult == "Email already exists"){
            model.addAttribute("message", "This Email is already has been registered . . . ");
            System.out.println("rejected due to existing email . . . ");
            return "auth/custlogin";
        }else {
            System.out.println("Registration Successfull .....");

            // Send success message after redirect
            redirectAttributes.addFlashAttribute("SignupSucceedMessage", "Successful");
            //Calling Service to Create an cart on Cart Table....
            String createCartResult = serviceforCart.createCart(customer);
            if (createCartResult.equals("Success")){
                return "CustomerLogin";
            }else {
                return "auth/custlogin";
            }

        }
    }


    @RequestMapping("/CustomerLogin")
    public String CustomerLogin(){
        System.out.println("Customer login is loaded ...");
        return "CustomerLogin";
    }


    @GetMapping("/product/productdetail/{productid}")
    public String getProductdetail(@PathVariable Long productid, Model model){
        System.out.println("product detail method in product controller is called...");

        try{
            Availableitems item = findAnyItem.findSpecificItem(productid);
            model.addAttribute("item",item);
            return "ProductDetails";
        }catch(RuntimeException e) {
            e.printStackTrace();
            return "index";
        }
    }

    @GetMapping("/Profile")
    public String Profile(){
        return "Profile";
    }

    @GetMapping("/itemsforbrands")
    public  String itemsforbrands(){
        return "BrandViseProducts";
    }

    @GetMapping("/AboutUs")
    public String AboutUs(){
        return "AboutUs";
    }

    @GetMapping("/Locations")
    public String Locations(){
        return "LocationDetails";
    }

    @GetMapping("/Branches")
    public String Branches(){
        return "LocationDetails";
    }

    @GetMapping("/Privacy_Policies")
    public String Privacy_Policies(){
        return "LocationDetails";
    }

    @GetMapping("/PaymentSuccess")
    public String PaymentSuccess(){
        return "PaymentSucced";
    }

    @GetMapping("/PaymentUnsuccess")
    public String PaymentUnsuccess(){
        return "PaymentCancled";
    }

}

