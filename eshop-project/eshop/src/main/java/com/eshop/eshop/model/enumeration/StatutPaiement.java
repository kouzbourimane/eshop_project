package com.eshop.eshop.model.enumeration;

public enum StatutPaiement {
    EN_ATTENTE, // Payment pending
    VALIDE, // Payment validated
    REMBOURSE // Payment refunded (when order is cancelled)
}
