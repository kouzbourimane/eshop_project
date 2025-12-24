package com.eshop.eshop.dto;

// c'est la classe utilise pour la creation d'une commande, il contient les infos de livraison
public class CreateCommandeRequest {

    private String adresseLivraison;
    private String telephone;
    private String methodePaiement; // CARTE, PAYPAL, LIVRAISON

    // Constructeurs
    public CreateCommandeRequest() {
    }

    public CreateCommandeRequest(String adresseLivraison, String telephone, String methodePaiement) {
        this.adresseLivraison = adresseLivraison;
        this.telephone = telephone;
        this.methodePaiement = methodePaiement;
    }

    // Getters et Setters
    public String getAdresseLivraison() {
        return adresseLivraison;
    }

    public void setAdresseLivraison(String adresseLivraison) {
        this.adresseLivraison = adresseLivraison;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }

    public String getMethodePaiement() {
        return methodePaiement;
    }

    public void setMethodePaiement(String methodePaiement) {
        this.methodePaiement = methodePaiement;
    }
}
