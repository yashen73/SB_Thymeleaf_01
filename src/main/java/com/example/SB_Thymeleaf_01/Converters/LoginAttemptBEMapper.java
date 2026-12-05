package com.example.SB_Thymeleaf_01.Converters;

import com.example.SB_Thymeleaf_01.Models.LoginAttempts;
import lombok.experimental.UtilityClass;

import java.time.Instant;
import java.util.Date;

@UtilityClass
public class LoginAttemptBEMapper {

    public static LoginAttempts toLoginAttempt(String username){
        LoginAttempts newAttempt = new LoginAttempts();
        newAttempt.setUsername(username);
        newAttempt.setAttemptTime(Instant.now());
        return newAttempt;
    }

}
