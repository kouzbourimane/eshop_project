package com.eshop.eshop.dto;

public class CategorieDto {

    private String nom;
    private String description;

    // Constructeurs
    public CategorieDto() {
    }

    public CategorieDto(String nom, String description) {
        this.nom = nom;
        this.description = description;
    }

    // Getters et Setters
    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
