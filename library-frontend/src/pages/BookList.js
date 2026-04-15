import React, { useState, useEffect } from "react";
import BookService from "../services/book.service";
import AuthService from "../services/auth.service";
import { Link } from "react-router-dom";
import axios from "axios";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [searchTitle, setSearchTitle] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [showModal, setShowModal] = useState(false);
  const [bookToDelete, setBookToDelete] = useState(null);

  const user = AuthService.getCurrentUser();
  const isAdmin = user && user.role === 'ROLE_ADMIN';

  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [comment, setComment] = useState("");
  const [stars, setStars] = useState(5);

  const openFeedback = (book) => {
    setSelectedBook(book);
    setShowFeedbackModal(true);
  };

  const submitFeedback = () => {
    if (!user || (!user.accessToken && !user.token)) {
      alert("Trebuie sa fii logat pentru a lasa un review!");
      return;
    }

    const tokenToUse = user.token || user.accessToken;

    const data = {
      comment: comment,
      stars: parseInt(stars),
      book: { id: selectedBook.id }
    };

    axios.post("http://localhost:8081/api/feedbacks", data, {
      headers: { Authorization: "Bearer " + tokenToUse }
    }).then(() => {
      alert("Feedback salvat!");
      setShowFeedbackModal(false);
      setComment("");
      retrieveBooks();
    }).catch(err => {
      console.error("Eroare feedback:", err);
      alert("Eroare la salvarea feedback-ului.");
    });
  };

  useEffect(() => {
    retrieveBooks();
  }, []);

  const retrieveBooks = () => {
    BookService.getAllBooks()
      .then((response) => {
        console.log("Datele primite de la Java:", response.data);
        setBooks(response.data);
      })
      .catch((e) => {
        console.error("Eroare la preluarea cartilor", e);
      });
  };

  const onChangeSearchTitle = (e) => {
    setSearchTitle(e.target.value);
    setCurrentPage(1);
  };

  const triggerDelete = (book) => {
    setBookToDelete(book);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (bookToDelete) {
      BookService.deleteBook(bookToDelete.id)
        .then(() => {
          retrieveBooks();
          setShowModal(false);
        })
        .catch((e) => {
          console.error("Eroare la stergere", e);
          setShowModal(false);
        });
    }
  };

  const filteredBooks = books.filter((book) =>
    book.title?.toLowerCase().includes(searchTitle.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredBooks.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);

  const getAverageRating = (feedbacks) => {
    if (!feedbacks || feedbacks.length === 0) {
      return "Fara recenzii";
    }
    const sum = feedbacks.reduce((total, feedback) => total + feedback.stars, 0);
    const average = sum / feedbacks.length;
    return `Nota: ${average.toFixed(1)} / 5`; 
  };

  return (
    <div className="container mt-4">
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Cauta dupa titlu..."
            value={searchTitle}
            onChange={onChangeSearchTitle}
          />
        </div>
        <div className="col-md-4 text-end">
          {isAdmin && (
            <Link to={"/add-book"} className="btn btn-primary">
              Adauga Carte
            </Link>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              {}
              <th>ISBN</th>
              <th>Titlu</th>
              <th>Autor</th>
              <th>Categorie</th>
              <th>Rating</th>
              <th>Actiuni</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((book) => (
              <tr key={book.id}>
                {}
                <td className="fw-bold">{book.isbn}</td>
                <td>{book.title}</td>
                <td>
                  {book.authorNames && Array.isArray(book.authorNames) && book.authorNames.length > 0 
                    ? book.authorNames.join(", ") 
                    : "Fara autor"}
                </td>
                <td>{book.categoryName || "Fara categorie"}</td>
                <td className="fw-bold text-success">
                  {getAverageRating(book.feedbacks)}
                </td>
                <td>
                  {isAdmin && (
                    <>
                      <Link to={`/edit-book/${book.id}`} className="btn btn-warning btn-sm me-2">
                        Edit
                      </Link>
                      <button className="btn btn-danger btn-sm me-2" onClick={() => triggerDelete(book)}>
                        Delete
                      </button>
                    </>
                  )}
                  {user && (
                    <button className="btn btn-info btn-sm text-white" onClick={() => openFeedback(book)}>
                      Review
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <button className="btn btn-outline-secondary" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
          Inapoi
        </button>
        <span>Pagina {currentPage} din {totalPages === 0 ? 1 : totalPages}</span>
        <button className="btn btn-outline-secondary" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage >= totalPages}>
          Inainte
        </button>
      </div>

      {}
      {showModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header"><h5>Confirmare Stergere</h5></div>
              <div className="modal-body">Sunteti sigur ca doriti sa stergeti cartea "{bookToDelete?.title}"?</div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Anuleaza</button>
                <button className="btn btn-danger" onClick={confirmDelete}>Da, sterge</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showFeedbackModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header"><h5>Lasa un review pentru {selectedBook?.title}</h5></div>
              <div className="modal-body">
                <label>Nota (1-5):</label>
                <select className="form-select mb-3" value={stars} onChange={(e) => setStars(e.target.value)}>
                  <option value="1">1 Stea</option>
                  <option value="2">2 Stele</option>
                  <option value="3">3 Stele</option>
                  <option value="4">4 Stele</option>
                  <option value="5">5 Stele</option>
                </select>
                <label>Comentariu:</label>
                <textarea className="form-control" rows="3" value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowFeedbackModal(false)}>Inchide</button>
                <button className="btn btn-primary" onClick={submitFeedback}>Trimite Review</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookList;