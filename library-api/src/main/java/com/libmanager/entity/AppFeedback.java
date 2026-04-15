package com.libmanager.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "app_feedbacks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AppFeedback {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int rating;         
    private String recommend;   
    private boolean newsletter; 
    
    @Column(columnDefinition = "TEXT")
    private String comment;     
}