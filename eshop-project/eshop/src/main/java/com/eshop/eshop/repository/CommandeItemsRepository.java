package com.eshop.eshop.repository;

import com.eshop.eshop.model.CommandeItems;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommandeItemsRepository extends JpaRepository<CommandeItems, Long> {

    // Trouver les 15 produits les plus vendus (uniquement les commandes CONFIRMÉES)
    @Query("SELECT ci.produit.id, ci.produit.nom, ci.produit.prix, ci.produit.imageUrl, SUM(ci.quantite) as totalVendu "
            +
            "FROM CommandeItems ci " +
            "WHERE ci.commande.statut = com.eshop.eshop.model.enumeration.StatutCommande.CONFIRMEE " +
            "GROUP BY ci.produit.id, ci.produit.nom, ci.produit.prix, ci.produit.imageUrl " +
            "ORDER BY totalVendu DESC")
    List<Object[]> findTop15BestSellingProducts();
}
