package com.eshop.eshop.model.enumeration;

public enum StatutCommande {
    EN_ATTENTE, // Order created, waiting for admin confirmation
    CONFIRMEE, // Order confirmed by admin, stock decreased
    ANNULEE, // Order cancelled, stock restored
    LIVREE, // Order delivered to customer
    REMBOURSEE // Order refunded
}
