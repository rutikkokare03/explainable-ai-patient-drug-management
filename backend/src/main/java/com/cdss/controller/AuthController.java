package com.cdss.controller;

import com.cdss.dto.CreateStaffRequest;
import com.cdss.dto.RegisterRequest;
import com.cdss.model.Role;
import com.cdss.model.User;
import com.cdss.repository.UserRepository;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /** Public: a patient creates their own account. Role is always PATIENT here. */
    @PostMapping("/auth/register")
    public ResponseEntity<?> registerPatient(@Valid @RequestBody RegisterRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "Email already registered"));
        }
        User saved = userRepository.save(new User(
                req.getFullName(), req.getEmail(), passwordEncoder.encode(req.getPassword()), Role.PATIENT));
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("id", saved.getId(), "email", saved.getEmail(), "role", saved.getRole()));
    }

    /** Admin only: create Doctor / Nurse / Ambulance Staff / Admin accounts. */
    @PostMapping("/admin/users")
    public ResponseEntity<?> createStaff(@Valid @RequestBody CreateStaffRequest req) {
        if (userRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "Email already registered"));
        }
        User saved = userRepository.save(new User(
                req.getFullName(), req.getEmail(), passwordEncoder.encode(req.getPassword()), req.getRole()));
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("id", saved.getId(), "email", saved.getEmail(), "role", saved.getRole()));
    }

    /** Any logged-in user: who am I? Used by the frontend to pick the right dashboard. */
    @GetMapping("/me")
    public Map<String, Object> me(Principal principal) {
        User u = userRepository.findByEmail(principal.getName()).orElseThrow();
        return Map.of("id", u.getId(), "fullName", u.getFullName(), "email", u.getEmail(), "role", u.getRole());
    }
}
