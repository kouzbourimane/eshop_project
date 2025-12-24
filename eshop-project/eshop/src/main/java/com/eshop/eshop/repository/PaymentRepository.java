package com.eshop.eshop.repository;

import com.eshop.eshop.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Trouver un paiement par l'ID de la commande
    Optional<Payment> findByCommande_Id(Long commandeId);

    // Trouver un paiement par référence de transaction
    Optional<Payment> findByReferenceTransaction(String referenceTransaction);
}
