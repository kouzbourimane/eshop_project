package com.eshop.eshop.controller;

import com.eshop.eshop.model.Commande;
import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.model.enumeration.Role;
import com.eshop.eshop.repository.CommandeRepository;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/utilisateurs")
@CrossOrigin("*")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUtilisateurController {

    private final UtilisateurRepository utilisateurRepository;
    private final CommandeRepository commandeRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUtilisateurController(UtilisateurRepository utilisateurRepository,
            CommandeRepository commandeRepository,
            PasswordEncoder passwordEncoder) {
        this.utilisateurRepository = utilisateurRepository;
        this.commandeRepository = commandeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /**
     * GET /api/admin/utilisateurs
     * Récupérer tous les utilisateurs (sans les mots de passe)
     */
    @GetMapping
    public ResponseEntity<List<UtilisateurResponse>> getAllUtilisateurs() {
        List<Utilisateur> utilisateurs = utilisateurRepository.findAll();

        List<UtilisateurResponse> response = utilisateurs.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/admin/utilisateurs
     * Créer un nouvel utilisateur (Admin ou Client)
     */
    @PostMapping
    public ResponseEntity<?> createUtilisateur(@RequestBody CreateUserRequest request) {
        if (utilisateurRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest()
                    .body(new MessageResponse("Cet email est déjà utilisé !"));
        }

        Utilisateur user = new Utilisateur();
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        try {
            user.setRole(Role.valueOf(request.getRole()));
        } catch (IllegalArgumentException e) {
            user.setRole(Role.CLIENT); // Default
        }

        utilisateurRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Utilisateur créé avec succès !"));
    }

    /**
     * DELETE /api/admin/utilisateurs/{id}
     * Supprimer un utilisateur
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<MessageResponse> deleteUtilisateur(@PathVariable Long id) {
        try {
            Utilisateur utilisateur = utilisateurRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Utilisateur introuvable avec l'ID : " + id));

            // Ne pas permettre de supprimer un admin (sauf soi-même, mais bon, sécurité
            // basique)
            // On peut optionnellement bloquer la suppression des admins ici

            utilisateurRepository.delete(utilisateur);
            return ResponseEntity.ok(new MessageResponse("Utilisateur supprimé avec succès."));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse(e.getMessage()));
        }
    }

    /**
     * GET /api/admin/utilisateurs/{id}/commandes
     * Récupérer l'historique des commandes d'un utilisateur
     */
    @GetMapping("/{id}/commandes")
    public ResponseEntity<List<CommandeSimple>> getUtilisateurCommandes(@PathVariable Long id) {
        try {
            utilisateurRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Utilisateur introuvable avec l'ID : " + id));

            List<Commande> commandes = commandeRepository.findByUtilisateur_IdUtilisateur(id);

            List<CommandeSimple> response = commandes.stream()
                    .map(c -> new CommandeSimple(
                            c.getId(),
                            c.getDateCommande(),
                            c.getStatut().toString(),
                            c.getTotal()))
                    .collect(Collectors.toList());

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Helper method to convert Utilisateur to response (without password)
    private UtilisateurResponse convertToResponse(Utilisateur user) {
        UtilisateurResponse response = new UtilisateurResponse();
        response.setId(user.getIdUtilisateur());
        response.setNom(user.getNom());
        response.setPrenom(user.getPrenom());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().toString());
        response.setDateCreation(user.getDateCreation());

        // Count user's orders
        long nombreCommandes = commandeRepository.findByUtilisateur_IdUtilisateur(user.getIdUtilisateur()).size();
        response.setNombreCommandes(nombreCommandes);

        return response;
    }

    // Inner classes for responses
    public static class CreateUserRequest {
        private String nom;
        private String prenom;
        private String email;
        private String password;
        private String role;

        // Getters and setters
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

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }
    }

    public static class UtilisateurResponse {
        private Long id;
        private String nom;
        private String prenom;
        private String email;
        private String role;
        private java.time.LocalDateTime dateCreation;
        private Long nombreCommandes;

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

        public String getRole() {
            return role;
        }

        public void setRole(String role) {
            this.role = role;
        }

        public java.time.LocalDateTime getDateCreation() {
            return dateCreation;
        }

        public void setDateCreation(java.time.LocalDateTime dateCreation) {
            this.dateCreation = dateCreation;
        }

        public Long getNombreCommandes() {
            return nombreCommandes;
        }

        public void setNombreCommandes(Long nombreCommandes) {
            this.nombreCommandes = nombreCommandes;
        }
    }

    public static class CommandeSimple {
        private Long id;
        private java.time.LocalDateTime dateCommande;
        private String statut;
        private Double total;

        public CommandeSimple(Long id, java.time.LocalDateTime dateCommande, String statut, Double total) {
            this.id = id;
            this.dateCommande = dateCommande;
            this.statut = statut;
            this.total = total;
        }

        // Getters and setters
        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public java.time.LocalDateTime getDateCommande() {
            return dateCommande;
        }

        public void setDateCommande(java.time.LocalDateTime dateCommande) {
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
    }

    public static class MessageResponse {
        private String message;

        public MessageResponse(String message) {
            this.message = message;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }
    }
}
