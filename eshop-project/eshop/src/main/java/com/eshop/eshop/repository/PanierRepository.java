package com.eshop.eshop.repository;

import com.eshop.eshop.model.PanierItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PanierRepository extends JpaRepository<PanierItem, Long> {

    // Récupérer tous les items du panier d'un utilisateur
    List<PanierItem> findByUtilisateur_IdUtilisateur(Long userId);

    // Vérifier si un produit est déjà dans le panier de l'utilisateur, Avant de d'ajouter un , on doit vérifier si ce produit n’est pas déjà présent
    // on a utilise simplement Produit_Id car on a dans Produit id et pas IdProduit comme Utilisateur ou on a idUtilisateur, donc on a utilise IdUtilisateur
    Optional<PanierItem> findByUtilisateur_IdUtilisateurAndProduit_Id(Long userId, Long produitId);

    // Supprimer tous les items du panier d'un utilisateur (vider le panier)
    void deleteByUtilisateur_IdUtilisateur(Long userId);
}
