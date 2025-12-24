package com.eshop.eshop.dto;

public class AuthResponse {

    private String token;
    private Long idUtilisateur;
    private String email;
    private String role;

    public AuthResponse(String token, Long idUtilisateur, String email, String role) {
        this.token = token;
        this.idUtilisateur = idUtilisateur;
        this.email = email;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getIdUtilisateur() {
        return idUtilisateur;
    }

    public void setIdUtilisateur(Long idUtilisateur) {
        this.idUtilisateur = idUtilisateur;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
