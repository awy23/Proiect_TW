package com.libmanager.controller;

import com.libmanager.entity.AppFeedback;
import com.libmanager.repository.AppFeedbackRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/app-feedback")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class AppFeedbackController {

    private final AppFeedbackRepository appFeedbackRepository;

    @PostMapping
    public ResponseEntity<?> submitAppFeedback(@RequestBody AppFeedback feedback) {
        appFeedbackRepository.save(feedback);
        return ResponseEntity.ok("Feedback-ul despre aplicație a fost salvat!");
    }
}