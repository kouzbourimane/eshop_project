package com.eshop.eshop.service;

import com.eshop.eshop.dto.DashboardStatsResponse;
import com.eshop.eshop.model.Commande;
import com.eshop.eshop.model.CommandeItems;
import com.eshop.eshop.model.Produit;
import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.model.enumeration.Role;
import com.eshop.eshop.model.enumeration.StatutCommande;
import com.eshop.eshop.repository.CommandeRepository;
import com.eshop.eshop.repository.ProduitRepository;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class DashboardService {

        private final CommandeRepository commandeRepository;
        private final ProduitRepository produitRepository;
        private final UtilisateurRepository utilisateurRepository;

        public DashboardService(CommandeRepository commandeRepository,
                        ProduitRepository produitRepository,
                        UtilisateurRepository utilisateurRepository) {
                this.commandeRepository = commandeRepository;
                this.produitRepository = produitRepository;
                this.utilisateurRepository = utilisateurRepository;
        }

        /**
         * Calculer toutes les statistiques du dashboard
         */
        public DashboardStatsResponse getDashboardStats() {
                DashboardStatsResponse stats = new DashboardStatsResponse();

                List<Commande> allCommandes = commandeRepository.findAll();

                // Order statistics
                stats.setTotalCommandes((long) allCommandes.size());
                stats.setCommandesEnAttente(allCommandes.stream()
                                .filter(c -> c.getStatut() == StatutCommande.EN_ATTENTE)
                                .count());
                stats.setCommandesConfirmees(allCommandes.stream()
                                .filter(c -> c.getStatut() == StatutCommande.CONFIRMEE)
                                .count());
                stats.setCommandesAnnulees(allCommandes.stream()
                                .filter(c -> c.getStatut() == StatutCommande.ANNULEE)
                                .count());

                // Revenue statistics
                double revenuTotal = allCommandes.stream()
                                .filter(c -> (c.getStatut() == StatutCommande.CONFIRMEE ||
                                                c.getStatut() == StatutCommande.LIVREE) && c.getTotal() != null)
                                .mapToDouble(Commande::getTotal)
                                .sum();
                stats.setRevenuTotal(revenuTotal);

                // Daily revenue
                LocalDateTime debutJour = LocalDateTime.now().toLocalDate().atStartOfDay();
                double revenuJour = allCommandes.stream()
                                .filter(c -> (c.getStatut() == StatutCommande.CONFIRMEE ||
                                                c.getStatut() == StatutCommande.LIVREE) &&
                                                c.getDateCommande() != null &&
                                                c.getDateCommande().isAfter(debutJour) &&
                                                c.getTotal() != null)
                                .mapToDouble(Commande::getTotal)
                                .sum();
                stats.setRevenuJour(revenuJour);

                // Weekly revenue
                LocalDateTime debutSemaine = LocalDateTime.now().minusDays(7);
                double revenuSemaine = allCommandes.stream()
                                .filter(c -> (c.getStatut() == StatutCommande.CONFIRMEE ||
                                                c.getStatut() == StatutCommande.LIVREE) &&
                                                c.getDateCommande() != null &&
                                                c.getDateCommande().isAfter(debutSemaine) &&
                                                c.getTotal() != null)
                                .mapToDouble(Commande::getTotal)
                                .sum();
                stats.setRevenuSemaine(revenuSemaine);

                // Monthly revenue
                LocalDateTime debutMois = LocalDateTime.now().minusDays(30);
                double revenuMois = allCommandes.stream()
                                .filter(c -> (c.getStatut() == StatutCommande.CONFIRMEE ||
                                                c.getStatut() == StatutCommande.LIVREE) &&
                                                c.getDateCommande() != null &&
                                                c.getDateCommande().isAfter(debutMois) &&
                                                c.getTotal() != null)
                                .mapToDouble(Commande::getTotal)
                                .sum();
                stats.setRevenuMois(revenuMois);

                // Out-of-stock products
                List<Produit> produitsEnRupture = produitRepository.findAll().stream()
                                .filter(p -> p.getQuantiteStock() != null && p.getQuantiteStock() == 0)
                                .collect(Collectors.toList());

                List<DashboardStatsResponse.ProduitEnRupture> produitsEnRuptureResponse = produitsEnRupture.stream()
                                .map(p -> new DashboardStatsResponse.ProduitEnRupture(
                                                p.getId(),
                                                p.getNom(),
                                                p.getCategorie() != null ? p.getCategorie().getNom()
                                                                : "Sans catégorie"))
                                .collect(Collectors.toList());
                stats.setProduitsEnRupture(produitsEnRuptureResponse);

                // Top-selling products
                Map<Long, ProductSales> productSalesMap = new HashMap<>();

                allCommandes.stream()
                                .filter(c -> (c.getStatut() == StatutCommande.CONFIRMEE ||
                                                c.getStatut() == StatutCommande.LIVREE) && c.getCommandeItems() != null)
                                .flatMap(c -> c.getCommandeItems().stream())
                                .filter(item -> item.getProduit() != null && item.getProduit().getId() != null)
                                .forEach(item -> {
                                        Long produitId = item.getProduit().getId();
                                        productSalesMap.putIfAbsent(produitId,
                                                        new ProductSales(item.getProduit().getNom(), 0L, 0.0));
                                        ProductSales sales = productSalesMap.get(produitId);
                                        sales.quantite += (item.getQuantite() != null ? item.getQuantite() : 0);
                                        sales.revenu += (item.getSousTotal() != null ? item.getSousTotal() : 0.0);
                                });

                List<DashboardStatsResponse.TopProduit> topProduits = productSalesMap.entrySet().stream()
                                .sorted((e1, e2) -> Long.compare(e2.getValue().quantite, e1.getValue().quantite))
                                .limit(5)
                                .map(entry -> new DashboardStatsResponse.TopProduit(
                                                entry.getKey(),
                                                entry.getValue().nom,
                                                entry.getValue().quantite,
                                                entry.getValue().revenu))
                                .collect(Collectors.toList());
                stats.setTopProduits(topProduits);

                // Total customers (users with CLIENT role)
                long totalClients = utilisateurRepository.findAll().stream()
                                .filter(u -> u.getRole() == Role.CLIENT)
                                .count();
                stats.setTotalClients(totalClients);

                return stats;
        }

        // Helper class for product sales aggregation
        private static class ProductSales {
                String nom;
                Long quantite;
                Double revenu;

                ProductSales(String nom, Long quantite, Double revenu) {
                        this.nom = nom;
                        this.quantite = quantite;
                        this.revenu = revenu;
                }
        }
}
