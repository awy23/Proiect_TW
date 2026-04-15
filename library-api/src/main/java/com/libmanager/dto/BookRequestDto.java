package com.libmanager.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.util.List;

@Data
public class BookRequestDto {
    
    @NotBlank(message = "Titlul cărții nu poate fi gol.")
    private String title;

    @NotBlank(message = "Codul ISBN este obligatoriu.")
    private String isbn;

    @NotNull(message = "Categoria este obligatorie.")
    private Long categoryId;

    private List<Long> authorIds;
}