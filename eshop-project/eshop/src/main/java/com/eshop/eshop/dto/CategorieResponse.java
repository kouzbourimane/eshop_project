package com.eshop.eshop.dto;

public class CategorieResponse {

    private Long idCategorie;
    private String nom;
    private String description;
    private Integer nombreProduits;

    // Constructeurs
    public CategorieResponse() {
    }

    public CategorieResponse(Long idCategorie, String nom, String description, Integer nombreProduits) {
        this.idCategorie = idCategorie;
        this.nom = nom;
        this.description = description;
        this.nombreProduits = nombreProduits;
    }

    // Getters et Setters
    public Long getIdCategorie() {
        return idCategorie;
    }

    public void setIdCategorie(Long idCategorie) {
        this.idCategorie = idCategorie;
    }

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

    public Integer getNombreProduits() {
        return nombreProduits;
    }

    public void setNombreProduits(Integer nombreProduits) {
        this.nombreProduits = nombreProduits;
    }
}
