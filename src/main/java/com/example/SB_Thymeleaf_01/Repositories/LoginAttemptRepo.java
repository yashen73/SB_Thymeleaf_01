package com.example.SB_Thymeleaf_01.Repositories;

import com.example.SB_Thymeleaf_01.Models.LoginAttempts;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoginAttemptRepo extends JpaRepository<LoginAttempts, String> {
}
