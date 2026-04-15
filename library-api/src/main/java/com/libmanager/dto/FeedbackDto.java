package com.libmanager.dto;

import lombok.Data;

@Data
public class FeedbackDto {
    private Long id;
    private int stars;
    private String comment;
}