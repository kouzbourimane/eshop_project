package com.eshop.eshop.dto;

import java.time.LocalDateTime;
import java.util.List;

public class CommandeDetailsResponse {

    private Long commandeId;
    private LocalDateTime dateCommande;
    private String statut;
    private Double total;
    private String adresseLivraison;
    private String telephone;

    // Customer information
    private CustomerInfo customer;

    // Order items
    private List<OrderItemInfo> items;

    // Payment information
    private PaymentInfo payment;

    // Constructors
    public CommandeDetailsResponse() {
    }

    // Nested classes for structured data
    public static class CustomerInfo {
        private Long id;
        private String nom;
        private String prenom;
        private String email;

        public CustomerInfo() {
        }

        public CustomerInfo(Long id, String nom, String prenom, String email) {
            this.id = id;
            this.nom = nom;
            this.prenom = prenom;
            this.email = email;
        }

        // Getters and setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getNom() {
            return nom;
        }

        public void setNom(String nom) {
            this.nom = nom;
        }

        public String getPrenom() {
            return prenom;
        }

        public void setPrenom(String prenom) {
            this.prenom = prenom;
        }

        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }
    }

    public static class OrderItemInfo {
        private Long produitId;
        private String nomProduit;
        private Integer quantite;
        private Double prixUnitaire;
        private Double sousTotal;

        public OrderItemInfo() {
        }

        public OrderItemInfo(Long produitId, String nomProduit, Integer quantite, Double prixUnitaire,
                Double sousTotal) {
            this.produitId = produitId;
            this.nomProduit = nomProduit;
            this.quantite = quantite;
            this.prixUnitaire = prixUnitaire;
            this.sousTotal = sousTotal;
        }

        // Getters and setters
        public Long getProduitId() {
            return produitId;
        }

        public void setProduitId(Long produitId) {
            this.produitId = produitId;
        }

        public String getNomProduit() {
            return nomProduit;
        }

        public void setNomProduit(String nomProduit) {
            this.nomProduit = nomProduit;
        }

        public Integer getQuantite() {
            return quantite;
        }

        public void setQuantite(Integer quantite) {
            this.quantite = quantite;
        }

        public Double getPrixUnitaire() {
            return prixUnitaire;
        }

        public void setPrixUnitaire(Double prixUnitaire) {
            this.prixUnitaire = prixUnitaire;
        }

        public Double getSousTotal() {
            return sousTotal;
        }

        public void setSousTotal(Double sousTotal) {
            this.sousTotal = sousTotal;
        }
    }

    public static class PaymentInfo {
        private Long paymentId;
        private String methodePaiement;
        private String statutPaiement;
        private LocalDateTime datePaiement;
        private String referenceTransaction;

        public PaymentInfo() {
        }

        public PaymentInfo(Long paymentId, String methodePaiement, String statutPaiement,
                LocalDateTime datePaiement, String referenceTransaction) {
            this.paymentId = paymentId;
            this.methodePaiement = methodePaiement;
            this.statutPaiement = statutPaiement;
            this.datePaiement = datePaiement;
            this.referenceTransaction = referenceTransaction;
        }

        // Getters and setters
        public Long getPaymentId() {
            return paymentId;
        }

        public void setPaymentId(Long paymentId) {
            this.paymentId = paymentId;
        }

        public String getMethodePaiement() {
            return methodePaiement;
        }

        public void setMethodePaiement(String methodePaiement) {
            this.methodePaiement = methodePaiement;
        }

        public String getStatutPaiement() {
            return statutPaiement;
        }

        public void setStatutPaiement(String statutPaiement) {
            this.statutPaiement = statutPaiement;
        }

        public LocalDateTime getDatePaiement() {
            return datePaiement;
        }

        public void setDatePaiement(LocalDateTime datePaiement) {
            this.datePaiement = datePaiement;
        }

        public String getReferenceTransaction() {
            return referenceTransaction;
        }

        public void setReferenceTransaction(String referenceTransaction) {
            this.referenceTransaction = referenceTransaction;
        }
    }

    // Main class getters and setters
    public Long getCommandeId() {
        return commandeId;
    }

    public void setCommandeId(Long commandeId) {
        this.commandeId = commandeId;
    }

    public LocalDateTime getDateCommande() {
        return dateCommande;
    }

    public void setDateCommande(LocalDateTime dateCommande) {
        this.dateCommande = dateCommande;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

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

    public CustomerInfo getCustomer() {
        return customer;
    }

    public void setCustomer(CustomerInfo customer) {
        this.customer = customer;
    }

    public List<OrderItemInfo> getItems() {
        return items;
    }

    public void setItems(List<OrderItemInfo> items) {
        this.items = items;
    }

    public PaymentInfo getPayment() {
        return payment;
    }

    public void setPayment(PaymentInfo payment) {
        this.payment = payment;
    }
}
