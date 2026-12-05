package com.example.SB_Thymeleaf_01.Controller.Auth;
import com.example.SB_Thymeleaf_01.DTO.AdminDTO;
import com.example.SB_Thymeleaf_01.DTO.CustomerLoginRequest;
import com.example.SB_Thymeleaf_01.Models.Admin;
import com.example.SB_Thymeleaf_01.Models.Customer;
import com.example.SB_Thymeleaf_01.Models.LoginAttempts;
import com.example.SB_Thymeleaf_01.Models.Roles;
import com.example.SB_Thymeleaf_01.Security.JwtUtil;
import com.example.SB_Thymeleaf_01.Service.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import javax.management.relation.Role;
import java.time.Duration;

import static com.example.SB_Thymeleaf_01.Enums.AttemptStatus.*;

@Slf4j
@RestController
@RequestMapping("/auth")
public class AuthController {

    private JwtUtil jwtUtil = new JwtUtil();

    @Autowired
    private LoginService loginService;
    @Autowired
    private AdminService adminService;
    @Autowired
    private CustomerSerivce customerSerivce;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private CartService cartService;
    @Autowired
    private LoginAttemptService loginAttemptService;

    @PostMapping("/custlogin")
    private ResponseEntity<?> login(@RequestBody CustomerLoginRequest loginRequest) {
        System.out.println("\n\n<<<<AUTH CONTROLLER>>>> custlogin is called....");

        String loginresult = loginService.customerlogincheckup(loginRequest.getMail(), loginRequest.getPassword());

        System.out.println("login result is : "+ loginresult);

        if (loginresult.equals("Login Successful")) {
            System.out.println("Service Class says customer exists....");
            CustomerLoginRequest updatedLoginRequest = loginService.findandSetUsername(loginRequest);

            //Generating Token
            String token = jwtUtil.generateToken(updatedLoginRequest.getUsername());
            System.out.println("The Token is:"+token);

            //Recording LoginAttempt
            LoginAttempts attempt = loginAttemptService.createLoginAttemptforCustomer(loginRequest, SUCCESS);
            String loginRecordResult = loginAttemptService.recordAttempt(attempt);
            System.out.println(loginRecordResult);

            //build cookie for JWT
            ResponseCookie cookie = ResponseCookie.from("access_token", token)
                    .httpOnly(true)
                    .secure(true)
                    .path("/")
                    .sameSite("Lax")
                    .maxAge(Duration.ofDays(2))
                    .build();

            //Sending cookies.
            return ResponseEntity.accepted()
                    .header(HttpHeaders.SET_COOKIE, cookie.toString())
                    .body("Login Succeed");

        } else if (loginresult.equals("user not found")) {
            //Recording LoginAttempt
            LoginAttempts attempt = loginAttemptService.createLoginAttemptforCustomer(loginRequest, NOTVALID);
            loginAttemptService.recordAttempt(attempt);
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }else {
            //Recording LoginAttempt
            LoginAttempts attempt = loginAttemptService.createLoginAttemptforCustomer(loginRequest, REJECTED);
            loginAttemptService.recordAttempt(attempt);
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping("/custsignup")
    private String custsignup(@RequestBody Customer customer){
        System.out.println("\n\n<<<<AUTH CONTROLLER>>>> custSignup is called....");
        try{
            String encodedPassword = passwordEncoder.encode(customer.getPassword());
            customer.setPassword(encodedPassword);
            customerSerivce.save(customer);
            cartService.createCart(customer);
            return "success";
        }catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, e.getMessage());
        }
    }

    @PostMapping("/AdminSignUp")
    private String  AdminSignUp(@RequestBody Admin admin){
        System.out.println("\n\n<<<<AUTH CONTROLLER>>>> AdminSignup is called....");
        try {
            String AdminSignUpResult = adminService.AdminSignUp(admin);
            return AdminSignUpResult;
        }catch (Exception e){
            throw e;
        }
    }

    @PostMapping("/adminLoginCheckup")
    public ResponseEntity<?> adminLoginCheckup(@RequestBody AdminDTO adminDTO){
        System.out.println("\n\n<<<<AUTH CONTROLLER>>>> adminLoginCheckup is called....");
        String loginCheckUpResult =  adminService.AdminLoginCheckup(adminDTO);
        if(loginCheckUpResult.equals("Successful")){
            String token = jwtUtil.generateToken(adminDTO.getAdminUsername());
            ResponseCookie cookie = ResponseCookie.from("access_token", token)
                    .httpOnly(true)
                    .secure(true)
                    .path("/")
                    .sameSite("Lax")
                    .maxAge(Duration.ofDays(2))
                    .build();

            return ResponseEntity.ok()
                    .header(HttpHeaders.SET_COOKIE, cookie.toString())
                    .body("Login Succeed");

        } else if (loginCheckUpResult.equals("Invalid Credentials")) {
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }

    @PostMapping("/Add_Role")
    private ResponseEntity<?> Add_Role(@RequestBody Roles role) {
        System.out.println("\n\n<<<<AUTH CONTROLLER>>>> Add_Role is called....");
        try{
            adminService.AddingRole(role);
            return ResponseEntity.ok(HttpStatus.ACCEPTED);
        }catch (Exception e) {
            return ResponseEntity.internalServerError().body(e.getMessage());
        }
    }
}
