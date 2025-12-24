package com.eshop.eshop.repository;

import com.eshop.eshop.model.Commande;
import com.eshop.eshop.model.enumeration.StatutCommande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// je dois declarer les deux methodes  pour les utiliser dans le service
import java.util.List;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Long> {

    // Trouver toutes les commandes d'un utilisateur
    List<Commande> findByUtilisateur_IdUtilisateur(Long userId);

    // Trouver les commandes par statut (pour l'admin)
    List<Commande> findByStatut(StatutCommande statut);
}
