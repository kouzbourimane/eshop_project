package com.eshop.eshop.repository;

import com.eshop.eshop.model.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ProduitRepository extends JpaRepository<Produit, Long> {
    List<Produit> findByCategorie_Nom(String nom);

    List<Produit> findByPrixBetween(Double min, Double max);

    // Recherche du produit par nom ou description (insensible à la casse)
    @Query("SELECT p FROM Produit p WHERE LOWER(p.nom) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Produit> searchByKeyword(@Param("keyword") String keyword);
}
