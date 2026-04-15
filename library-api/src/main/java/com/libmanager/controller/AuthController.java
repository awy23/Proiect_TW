package com.libmanager.controller;

import com.libmanager.entity.User;
import com.libmanager.repository.UserRepository;
import com.libmanager.security.JwtUtils;
import com.libmanager.service.EmailService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtUtils jwtUtils;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Eroare: Email-ul este deja folosit!");
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        if (request.getEmail().contains("admin")) {
            user.setRole("ROLE_ADMIN");
        } else {
            user.setRole("ROLE_USER");
        }

        userRepository.save(user);

        try {
            emailService.sendNotification(
                request.getEmail(),
                "Bun venit pe LibraryApp!",
                "Salut! Contul tau a fost creat cu succes. Te poti loga acum in aplicatie."
            );
        } catch (Exception e) {
            System.out.println("Eroare la trimiterea emailului: " + e.getMessage());
        }

        return ResponseEntity.ok("Utilizator inregistrat cu succes!");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            if (passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                String token = jwtUtils.generateJwtToken(user.getEmail(), user.getRole());
                return ResponseEntity.ok(new JwtResponse(token, user.getEmail(), user.getRole()));
            }
        }
        return ResponseEntity.status(401).body("Email sau parola incorecta!");
    }

    @Data
    static class RegisterRequest {
        private String email;
        private String password;
    }

    @Data
    static class LoginRequest {
        private String email;
        private String password;
    }
    
    @Data
    static class JwtResponse {
        private final String token;
        private final String type = "Bearer";
        private final String email;
        private final String role;
    }
}