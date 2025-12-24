package com.eshop.eshop.controller;


import com.eshop.eshop.dto.AuthResponse;
import com.eshop.eshop.dto.LoginRequest;
import com.eshop.eshop.dto.RegisterRequest;
import com.eshop.eshop.dto.UserResponse;
import com.eshop.eshop.model.Utilisateur;
import com.eshop.eshop.service.AuthService;
import com.eshop.eshop.security.JwtService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")  // Toutes les routes commencent par /auth
@CrossOrigin(origins = "http://localhost:3000") // Pour autoriser React à appeler l'API
public class AuthController {

    private final AuthService authService;
    private JwtService jwtService;

    public AuthController(AuthService authService, JwtService jwtService) {
        this.authService = authService;
        this.jwtService = jwtService;
    }

    // ===============================
    // ❗ 1. Endpoint inscription
    // ===============================
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody RegisterRequest request) {
        UserResponse response = authService.register(request);
        return ResponseEntity.ok(response);
    }

    // ===============================
    // ❗ 2. Endpoint connexion (login)
    // ===============================
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {

        Utilisateur user = authService.login(request);
        String token = jwtService.generateToken(user.getEmail());

        AuthResponse response = new AuthResponse(
                token,
                user.getIdUtilisateur(),
                user.getEmail(),
                user.getRole().name()    // si role = enum
        );


        return ResponseEntity.ok(response);
    }
}

