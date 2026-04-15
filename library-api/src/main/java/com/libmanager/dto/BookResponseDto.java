package com.libmanager.dto;

import lombok.Data;
import java.util.List;

@Data
public class BookResponseDto {
    private Long id;
    private String title;
    private String isbn;
    private String categoryName;
    private List<String> authorNames;
    private List<FeedbackDto> feedbacks; 
}