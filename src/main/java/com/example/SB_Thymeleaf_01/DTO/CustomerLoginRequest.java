package com.example.SB_Thymeleaf_01.DTO;


import lombok.Data;

@Data
public class CustomerLoginRequest {
    private  String mail;
    private  String password;
    private String username;

    public String getMail() {
        return mail;
    }

    public void setMail(String mail) {
        this.mail = mail;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    @Override
    public String toString() {
        return "CustomerLoginRequest{" +
                "mail='" + mail + '\'' +
                ", password='" + password + '\'' +
                ", username='" + username + '\'' +
                '}';
    }
}
