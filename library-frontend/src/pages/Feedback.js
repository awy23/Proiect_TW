import React, { useState } from "react";
import axios from "axios";
import AuthService from "../services/auth.service";
const Feedback = () => {
  const [formData, setFormData] = useState({
    rating: "5",
    recommend: "da",
    newsletter: false,
    comment: ""
  });

const handleSubmit = (e) => {
    e.preventDefault();

    const user = AuthService.getCurrentUser();
    const tokenToUse = user ? (user.token || user.accessToken) : null;

    const config = tokenToUse 
      ? { headers: { Authorization: "Bearer " + tokenToUse } }
      : {};

    axios.post("http://localhost:8081/api/app-feedback", {
      rating: parseInt(formData.rating),
      recommend: formData.recommend,
      newsletter: formData.newsletter,
      comment: formData.comment
    }, config)
    .then(response => {
      alert("Multumim pentru feedback! Datele au fost salvate.");
      setFormData({ rating: "5", recommend: "da", newsletter: false, comment: "" });
    })
    .catch(error => {
      console.error("Eroare la trimitere:", error);
      alert("A aparut o eroare. Verifica consola (F12) pentru detalii.");
    });
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 m-auto shadow" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Formular Feedback Aplicatie</h3>
        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label">Nota pentru aplicatie:</label>
            <select className="form-select" value={formData.rating} onChange={(e) => setFormData({...formData, rating: e.target.value})}>
              <option value="5">5 - Excelent</option>
              <option value="4">4 - Bun</option>
              <option value="3">3 - Satisfacator</option>
              <option value="2">2 - Slab</option>
              <option value="1">1 - Foarte slab</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="d-block mb-2">Recomanzi aplicatia?</label>
            <div className="form-check form-check-inline">
              <input type="radio" className="form-check-input" name="rec" value="da" checked={formData.recommend === "da"} onChange={() => setFormData({...formData, recommend: "da"})} />
              <label className="form-check-label">Da</label>
            </div>
            <div className="form-check form-check-inline">
              <input type="radio" className="form-check-input" name="rec" value="nu" checked={formData.recommend === "nu"} onChange={() => setFormData({...formData, recommend: "nu"})} />
              <label className="form-check-label">Nu</label>
            </div>
          </div>

          <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" checked={formData.newsletter} onChange={(e) => setFormData({...formData, newsletter: e.target.checked})} />
            <label className="form-check-label">Vreau sa primesc noutati pe email</label>
          </div>

          <div className="mb-3">
            <label className="form-label">Comentarii:</label>
            <textarea className="form-control" rows="3" value={formData.comment} onChange={(e) => setFormData({...formData, comment: e.target.value})} placeholder="Spune-ne parerea ta..."></textarea>
          </div>

          <button type="submit" className="btn btn-primary w-100">Trimite Feedback</button>
        </form>
      </div>
    </div>
  );
};

export default Feedback;