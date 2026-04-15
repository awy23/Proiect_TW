import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth.service";

const EditAuthor = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [author, setAuthor] = useState({
    name: "",
    nationality: "",
    birthYear: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:8081/api/authors`)
      .then(response => {
        const currentAuthor = response.data.find(a => a.id === parseInt(id));
        if (currentAuthor) {
          setAuthor({
            name: currentAuthor.name,
            nationality: currentAuthor.nationality || "",
            birthYear: currentAuthor.birthYear || ""
          });
        }
      })
      .catch(e => console.error("Eroare la preluare date autor:", e));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const user = AuthService.getCurrentUser();
    const token = user ? (user.token || user.accessToken) : null;

    const dataToSend = {
      name: author.name,
      nationality: author.nationality,
      birthYear: author.birthYear ? parseInt(author.birthYear) : null
    };

    axios.put(`http://localhost:8081/api/authors/${id}`, dataToSend, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      alert("Autor modificat cu succes!");
      navigate("/authors");
    })
    .catch((e) => {
      console.error("Eroare la actualizare:", e);
      alert("A apărut o eroare la salvare!");
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Editează Autorul</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nume Complet:</label>
            <input type="text" className="form-control" required value={author.name} onChange={(e) => setAuthor({ ...author, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Naționalitate:</label>
            <input type="text" className="form-control" value={author.nationality} onChange={(e) => setAuthor({ ...author, nationality: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Anul Nașterii:</label>
            <input type="number" className="form-control" value={author.birthYear} onChange={(e) => setAuthor({ ...author, birthYear: e.target.value })} />
          </div>
          <div className="d-flex justify-content-between mt-4">
            <button type="button" className="btn btn-secondary" onClick={() => navigate("/authors")}>Anulează</button>
            <button type="submit" className="btn btn-success">Salvează Modificările</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAuthor;