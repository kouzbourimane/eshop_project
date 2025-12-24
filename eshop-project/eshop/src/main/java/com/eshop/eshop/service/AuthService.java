package com.eshop.eshop.service;

import com.eshop.eshop.dto.RegisterRequest;
import com.eshop.eshop.dto.UserResponse;
import com.eshop.eshop.dto.LoginRequest;
import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.model.enumeration.Role;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UtilisateurRepository utilisateurRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UtilisateurRepository utilisateurRepository) {
        this.utilisateurRepository = utilisateurRepository;
        this.passwordEncoder = new BCryptPasswordEncoder(); // Pour crypter les mots de passe
    }

    public UserResponse register(RegisterRequest request) {

        // 1. Vérifier que l'email est unique
        if (utilisateurRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email déjà utilisé !");
        }

        // 2. Crypter le mot de passe
        String hashedPassword = passwordEncoder.encode(request.getPassword());

        // 3. Créer un utilisateur
        Utilisateur user = new Utilisateur();
        user.setEmail(request.getEmail());
        user.setNom(request.getNom());
        user.setPrenom(request.getPrenom());
        user.setPassword(hashedPassword);
        user.setRole(Role.CLIENT);

        // 4. Sauvegarder dans la BD
        Utilisateur savedUser = utilisateurRepository.save(user);

        // 5. Retourner une réponse, c'est les donnees de l'utilisateur inscrit sans mot de passe
        return new UserResponse(
                savedUser.getIdUtilisateur(),
                savedUser.getEmail(),
                savedUser.getNom(),
                savedUser.getPrenom(),
                savedUser.getRole().name()
        );
    }

    public Utilisateur login(LoginRequest request) {

        // 1. Vérifier que l'utilisateur existe
        Utilisateur user = utilisateurRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Email incorrect !"));

        // 2. Vérifier le mot de passe
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Mot de passe incorrect !");
        }


        return user;
    }



}
