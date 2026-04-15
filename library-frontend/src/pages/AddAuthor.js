import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth.service";

const AddAuthor = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [nationality, setNationality] = useState("");
  const [birthYear, setBirthYear] = useState("");

  const saveAuthor = (e) => {
    e.preventDefault();

    const user = AuthService.getCurrentUser();
    const token = user ? (user.token || user.accessToken) : null;

    const data = {
      name: name,
      nationality: nationality,
      birthYear: parseInt(birthYear)
    };

    axios.post("http://localhost:8081/api/authors", data, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => {
      alert("Autor adaugat cu succes!");
      navigate("/authors");
    })
    .catch((e) => {
      console.error("Eroare la adaugare autor", e);
      alert("A apărut o eroare la salvare!");
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Adaugă Autor Nou</h3>
        <form onSubmit={saveAuthor}>
          <div className="mb-3">
            <label className="form-label">Nume Complet:</label>
            <input type="text" className="form-control" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Naționalitate:</label>
            <input type="text" className="form-control" value={nationality} onChange={(e) => setNationality(e.target.value)} />
          </div>
          <div className="mb-3">
            <label className="form-label">Anul Nașterii:</label>
            <input type="number" className="form-control" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-success w-100">Salvează Autorul</button>
        </form>
      </div>
    </div>
  );
};

export default AddAuthor;