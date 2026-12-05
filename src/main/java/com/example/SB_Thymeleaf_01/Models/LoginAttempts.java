package com.example.SB_Thymeleaf_01.Models;

import com.example.SB_Thymeleaf_01.Enums.AttemptStatus;
import jakarta.persistence.*;
import org.hibernate.annotations.UuidGenerator;

import java.time.Instant;
import java.util.UUID;

@Entity
public class LoginAttempts {
    @Id
    @GeneratedValue
    @UuidGenerator
    @Column(length = 36, updatable = false, nullable = false)
    private String uuid;

    @Column
    private String username;

    @Column
    private Instant attemptTime;

    @Column
    private AttemptStatus loginStatus;

    public String getUuid() {
        return uuid;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public Instant getAttemptTime() {
        return attemptTime;
    }

    public void setAttemptTime(Instant attemptTime) {
        this.attemptTime = attemptTime;
    }

    public AttemptStatus getLoginStatus() {
        return loginStatus;
    }

    public void setLoginStatus(AttemptStatus loginStatus) {
        this.loginStatus = loginStatus;
    }

    @Override
    public String toString() {
        return "LoginAttempts{" +
                "uuid='" + uuid + '\'' +
                ", username='" + username + '\'' +
                ", attemptTime=" + attemptTime +
                ", loginStatus=" + loginStatus +
                '}';
    }
}
