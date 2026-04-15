import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth.service";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    isbn: "",
    categoryId: "",
    authorId: "" 
  });

  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8081/api/authors`)
      .then(response => {
        const authorsList = response.data.content ? response.data.content : response.data;
        setAuthors(authorsList);
      })
      .catch(e => console.error("Eroare la preluarea autorilor:", e));

    axios.get(`http://localhost:8081/api/books/${id}`)
      .then(response => {
        setBook({
          title: response.data.title || "",
          isbn: response.data.isbn || "",
          categoryId: response.data.categoryId || "",
          authorId: ""
        });
      })
      .catch(e => console.error("Eroare la preluarea cartii:", e));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const user = AuthService.getCurrentUser();
    const token = user ? (user.token || user.accessToken) : null;

    const dataToSend = {
      title: book.title,
      isbn: book.isbn,
      categoryId: parseInt(book.categoryId),
      authorIds: [parseInt(book.authorId)] 
    };

    axios.put(`http://localhost:8081/api/books/${id}`, dataToSend, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      alert("Cartea a fost actualizata cu succes!");
      navigate("/books");
    })
    .catch((e) => {
      console.error("Eroare la actualizare:", e);
      alert("Eroare la salvare! Verifica consola.");
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Editeaza Cartea</h3>
        
        <div className="alert alert-info">
          <small>Nota: Alege categoria si autorul din lista pentru a salva.</small>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label">Titlu Carte:</label>
            <input 
              type="text" 
              className="form-control" 
              required 
              value={book.title} 
              onChange={(e) => setBook({ ...book, title: e.target.value })} 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">ISBN:</label>
            <input 
              type="text" 
              className="form-control" 
              required 
              value={book.isbn} 
              onChange={(e) => setBook({ ...book, isbn: e.target.value })} 
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Categorie:</label>
            <select 
              className="form-select" 
              required
              value={book.categoryId} 
              onChange={(e) => setBook({ ...book, categoryId: e.target.value })}
            >
              <option value="" disabled>Alege o categorie...</option>
              <option value="1">Fictiune</option>
              <option value="2">Stiinta si Tehnologie</option>
              <option value="3">Istorie si Geografie</option>
              <option value="4">Dezvoltare Personala</option>
              <option value="5">Arta si Arhitectura</option>
              <option value="6">Literatura</option> {}
            </select>
          </div>

          {}
          <div className="mb-3">
            <label className="form-label">Autor:</label>
            <select 
              className="form-select" 
              required
              value={book.authorId} 
              onChange={(e) => setBook({ ...book, authorId: e.target.value })}
            >
              <option value="" disabled>Alege un autor din baza de date...</option>
              {authors.map((author) => (
                <option key={author.id} value={author.id}>
                  {}
                  {author.name || `${author.firstName} ${author.lastName}`}
                </option>
              ))}
            </select>
          </div>
          
          <div className="d-flex justify-content-between mt-4">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/books")}>
              Anuleaza
            </button>
            <button type="submit" className="btn btn-success">
              Salveaza Modificarile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBook;