package com.libmanager.controller;

import com.libmanager.entity.UserProfile;
import com.libmanager.repository.UserProfileRepository;
import com.libmanager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class UserProfileController {

    @Autowired
    private UserProfileRepository profileRepository;

    @Autowired
    private UserRepository userRepository;

@GetMapping("/{email}")
public ResponseEntity<?> getProfile(@PathVariable String email) {
    return userRepository.findByEmail(email).map(user -> {
        UserProfile profile = user.getUserProfile();
        return ResponseEntity.ok(profile != null ? profile : new UserProfile());
    }).orElse(ResponseEntity.notFound().build());
}

@PutMapping("/{email}")
public ResponseEntity<?> updateProfile(@PathVariable String email, @RequestBody UserProfile profileData) {
    return userRepository.findByEmail(email).map(user -> {
        UserProfile profile = user.getUserProfile();
        if (profile == null) {
            profile = new UserProfile();
            profile.setUser(user);
        }
        profile.setPhoneNumber(profileData.getPhoneNumber());
        profile.setAddress(profileData.getAddress());
        profileRepository.save(profile);
        return ResponseEntity.ok("Succes");
    }).orElse(ResponseEntity.notFound().build());
}
}