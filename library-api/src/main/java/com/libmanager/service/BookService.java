package com.libmanager.service;

import com.libmanager.dto.BookRequestDto;
import com.libmanager.dto.BookResponseDto;
import com.libmanager.entity.Author;
import com.libmanager.entity.Book;
import com.libmanager.entity.Category;
import com.libmanager.repository.AuthorRepository; // ADAUGAT
import com.libmanager.repository.BookRepository;
import com.libmanager.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // ADAUGAT
import com.libmanager.dto.FeedbackDto;
import com.libmanager.entity.Feedback;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;
    private final AuthorRepository authorRepository; // ADAUGAT: Avem nevoie sa cautam autorii
    private final EmailService emailService;

    // 1. CREATE - Adăugare
    @Transactional
    public BookResponseDto createBook(BookRequestDto dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Eroare: Categoria nu a fost găsită!"));

        Book book = new Book();
        book.setTitle(dto.getTitle());
        book.setIsbn(dto.getIsbn());
        book.setCategory(category);

        if (dto.getAuthorIds() != null && !dto.getAuthorIds().isEmpty()) {
            List<Author> authors = authorRepository.findAllById(dto.getAuthorIds());
            book.setAuthors(authors);
        }

        Book savedBook = bookRepository.save(book);

        emailService.sendNotification(
            "admin@biblioteca.ro", 
            "Carte Nouă", 
            "A fost adăugată cartea: " + savedBook.getTitle()
        );

        return mapToDto(savedBook);
    }

    // 2. READ - Listare toate cărțile
    public List<BookResponseDto> getAllBooks() {
        return bookRepository.findAll().stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    // 3. READ - Găsire după ID
    public BookResponseDto getBookById(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cartea cu ID-ul " + id + " nu a fost găsită."));
        return mapToDto(book);
    }

    // 4. UPDATE - Editare
    @Transactional
    public BookResponseDto updateBook(Long id, BookRequestDto dto) {
        Book existingBook = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cartea cu ID-ul " + id + " nu a fost găsită."));

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Eroare: Categoria nu a fost găsită!"));

        existingBook.setTitle(dto.getTitle());
        existingBook.setIsbn(dto.getIsbn());
        existingBook.setCategory(category);

        if (dto.getAuthorIds() != null) {
            List<Author> newAuthors = authorRepository.findAllById(dto.getAuthorIds());
            existingBook.getAuthors().clear();
            existingBook.getAuthors().addAll(newAuthors);
        }

        Book updatedBook = bookRepository.save(existingBook);
        return mapToDto(updatedBook);
    }
    // 5. DELETE - Ștergere
    public void deleteBook(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cartea cu ID-ul " + id + " nu a fost găsită."));
        bookRepository.delete(book);
    }

    private BookResponseDto mapToDto(Book book) {
        BookResponseDto response = new BookResponseDto();
        response.setId(book.getId());
        response.setTitle(book.getTitle());
        response.setIsbn(book.getIsbn());
        
        if (book.getCategory() != null) {
            response.setCategoryName(book.getCategory().getName());
        }
        
        if (book.getAuthors() != null && !book.getAuthors().isEmpty()) {
            List<String> names = book.getAuthors().stream()
                    .map(Author::getName)
                    .collect(Collectors.toList());
            response.setAuthorNames(names);
        } else {
            response.setAuthorNames(List.of()); 
        }
        
        if (book.getFeedbacks() != null) {
            List<FeedbackDto> feedbackDtos = book.getFeedbacks().stream()
                    .map(this::mapFeedbackToDto)
                    .collect(Collectors.toList());
            response.setFeedbacks(feedbackDtos);
        } else {
            response.setFeedbacks(List.of());
        }

        return response;
    }

    private FeedbackDto mapFeedbackToDto(Feedback feedback) {
        FeedbackDto dto = new FeedbackDto();
        dto.setId(feedback.getId());
        dto.setStars(feedback.getStars());
        dto.setComment(feedback.getComment());
        return dto;
    }
}