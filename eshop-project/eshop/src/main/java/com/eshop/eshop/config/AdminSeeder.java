package com.eshop.eshop.config;

import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.model.enumeration.Role;
import com.eshop.eshop.repository.UtilisateurRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
public class AdminSeeder {

    @Bean
    public CommandLineRunner initAdmin(UtilisateurRepository utilisateurRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {

            // Vérifier si l'admin existe déjà
            if (utilisateurRepository.findByEmail("admin@eshop.com").isEmpty()) {

                Utilisateur admin = new Utilisateur();
                admin.setNom("Administrateur");
                admin.setPrenom("Système");
                admin.setEmail("admin@eshop.com");
                admin.setPassword(passwordEncoder.encode("admin123")); // Mot de passe : admin123
                admin.setRole(Role.ADMIN);
                admin.setDateCreation(LocalDateTime.now());

                utilisateurRepository.save(admin);
                System.out.println("✅ Compte ADMIN créé : admin@eshop.com / admin123");
            } else {
                System.out.println("ℹ️ Le compte Admin existe déjà.");
            }
        };
    }
}
