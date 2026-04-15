import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth.service";

const AuthorList = () => {
  const [authors, setAuthors] = useState([]);
  const [searchName, setSearchName] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [authorToDelete, setAuthorToDelete] = useState(null);

  const user = AuthService.getCurrentUser();
  const isAdmin = user && user.role === 'ROLE_ADMIN';

  useEffect(() => {
    retrieveAuthors();
  }, []);

  const retrieveAuthors = () => {
    axios.get("http://localhost:8081/api/authors")
      .then((response) => {
        setAuthors(response.data);
      })
      .catch((e) => {
        console.error("Eroare la preluarea autorilor", e);
      });
  };

  const onChangeSearchName = (e) => {
    setSearchName(e.target.value);
    setCurrentPage(1);
  };

  const triggerDelete = (id) => {
    setAuthorToDelete(id);
    setShowDeleteModal(true);
  };

  const executeDelete = () => {
    const token = user ? (user.token || user.accessToken) : null;

    axios.delete(`http://localhost:8081/api/authors/${authorToDelete}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      setShowDeleteModal(false); 
      retrieveAuthors(); 
      alert("Autorul a fost sters cu succes!");
    })
    .catch((e) => {
      console.error("Eroare la stergere", e);
      alert("A aparut o eroare la stergere.");
    });
  };

  const filteredAuthors = authors.filter((author) =>
    author.name?.toLowerCase().includes(searchName.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredAuthors.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredAuthors.length / itemsPerPage);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Lista Autori</h2>
      
      <div className="row mb-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control"
            placeholder="Cauta dupa nume autor..."
            value={searchName}
            onChange={onChangeSearchName}
          />
        </div>
        <div className="col-md-4 text-end">
          {isAdmin && (
            <Link to={"/add-author"} className="btn btn-primary">
              Adaugă Autor
            </Link>
          )}
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered shadow-sm">
          <thead className="table-dark">
            <tr>
              {}
              <th>Nume Autor</th>
              <th>Naționalitate</th>
              <th>Anul Nașterii</th>
              {isAdmin && <th>Actiuni</th>}
            </tr>
          </thead>
          <tbody>
            {currentItems.map((author) => (
              <tr key={author.id}>
                {}
                <td className="fw-bold">{author.name}</td>
                <td>{author.nationality || "Nespecificat"}</td>
                <td>{author.birthYear || "Nespecificat"}</td>
                {isAdmin && (
                  <td>
                    <Link to={`/edit-author/${author.id}`} className="btn btn-warning btn-sm me-2">
                      Editează
                    </Link>
                    <button 
                      className="btn btn-danger btn-sm" 
                      onClick={() => triggerDelete(author.id)}>
                      Sterge
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-between align-items-center mt-3">
        <button className="btn btn-outline-secondary" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
          Inapoi
        </button>
        <span className="fw-bold">Pagina {currentPage} din {totalPages === 0 ? 1 : totalPages}</span>
        <button className="btn btn-outline-secondary" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage >= totalPages}>
          Inainte
        </button>
      </div>

      {showDeleteModal && (
        <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirmare Stergere</h5>
                <button type="button" className="btn-close" onClick={() => setShowDeleteModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Esti sigur ca vrei sa stergi acest element? Actiunea este ireversibila.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
                  Anuleaza
                </button>
                <button type="button" className="btn btn-danger" onClick={executeDelete}>
                  Da, sterge
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthorList;