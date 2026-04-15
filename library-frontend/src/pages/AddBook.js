import React, { useState, useEffect } from "react";
import BookService from "../services/book.service";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddBook = () => {
  const [title, setTitle] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [authorId, setAuthorId] = useState("");
  
  const [authors, setAuthors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8081/api/authors")
      .then(response => {
        const authorsList = response.data.content ? response.data.content : response.data;
        setAuthors(authorsList);
      })
      .catch(e => console.error("Eroare la preluarea autorilor:", e));
  }, []);

  const saveBook = (e) => {
    e.preventDefault();
    
    const bookData = { 
        title: title, 
        isbn: isbn,
        categoryId: parseInt(categoryId),
        authorIds: [parseInt(authorId)] 
    };

    BookService.createBook(bookData)
      .then(() => {
        alert("Carte adaugata cu succes!");
        navigate("/books");
      })
      .catch(err => {
        console.error("Eroare la salvare", err);
        alert("A aparut o eroare. Verifica daca ai selectat Categoria si Autorul.");
      });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 m-auto" style={{maxWidth: "500px"}}>
        <h3 className="text-center mb-4">Adauga o carte noua</h3>
        <form onSubmit={saveBook}>
          
          <div className="mb-3">
            <label className="form-label fw-bold">Titlu</label>
            <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Ex: Amintiri din copilarie" />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Cod ISBN</label>
            <input type="text" className="form-control" value={isbn} onChange={(e) => setIsbn(e.target.value)} required placeholder="Ex: 9781234567890" />
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Categorie</label>
            <select className="form-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
              <option value="" disabled>Alege o categorie...</option>
              <option value="1">Fictiune</option>
              <option value="2">Stiinta si Tehnologie</option>
              <option value="3">Istorie si Geografie</option>
              <option value="4">Dezvoltare Personala</option>
              <option value="5">Arta si Arhitectura</option>
              <option value="6">Literatura</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">Autor</label>
            <select className="form-select" value={authorId} onChange={(e) => setAuthorId(e.target.value)} required>
              <option value="" disabled>Selecteaza autorul din lista...</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {author.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4">
            <button type="submit" className="btn btn-success w-100 fw-bold">Salveaza Cartea</button>
            <button type="button" className="btn btn-link w-100 mt-2 text-secondary" onClick={() => navigate("/books")}>Anuleaza</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;