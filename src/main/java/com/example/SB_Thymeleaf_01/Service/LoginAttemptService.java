package com.example.SB_Thymeleaf_01.Service;

import com.example.SB_Thymeleaf_01.Converters.LoginAttemptBEMapper;
import com.example.SB_Thymeleaf_01.DTO.CustomerLoginRequest;
import com.example.SB_Thymeleaf_01.Enums.AttemptStatus;
import com.example.SB_Thymeleaf_01.Models.LoginAttempts;
import com.example.SB_Thymeleaf_01.Repositories.LoginAttemptRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Service;

@Service
public class LoginAttemptService {

    @Autowired
    private LoginAttemptRepo loginAttemptRepo;

    public LoginAttempts createLoginAttemptforCustomer(CustomerLoginRequest request, AttemptStatus status) {
        LoginAttempts newAttempt = LoginAttemptBEMapper.toLoginAttempt(request.getUsername());
        newAttempt.setLoginStatus(status);

        return newAttempt;
    }

    public String recordAttempt(LoginAttempts attempt) {
        try{
            loginAttemptRepo.save(attempt);

            return "Login Attempt Success...";
        }catch(Exception e){
            return  e.getMessage().toString();
        }
    }

    public String showAllAttempts(String username){
        return null;
    }
}
