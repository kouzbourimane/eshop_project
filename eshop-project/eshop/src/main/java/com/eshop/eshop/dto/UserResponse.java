package com.eshop.eshop.dto;


// DTO pour renvoyer des infos sans mot de passe
public class UserResponse {

    private Long idUtilisateur;
    private String email;
    private String nom;
    private String prenom;
    private String role;

    public UserResponse(Long idUtilisateur, String email, String nom, String prenom, String role) {
        this.idUtilisateur = idUtilisateur;
        this.email = email;
        this.nom = nom;
        this.prenom = prenom;
        this.role = role;
    }

    // Getters seulement (on ne va pas modifier)


    public Long getIdUtilisateur() {
        return idUtilisateur;
    }

    public String getEmail() {
        return email;
    }

    public String getNom() {
        return nom;
    }

    public String getPrenom() {
        return prenom;
    }

    public String getRole() {
        return role;
    }
}
