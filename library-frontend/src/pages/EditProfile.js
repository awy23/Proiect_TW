import React, { useState, useEffect, useCallback } from "react";
import AuthService from "../services/auth.service";
import axios from "axios";

const EditProfile = () => {
  const user = AuthService.getCurrentUser();
  const [profile, setProfile] = useState({
    phoneNumber: "",
    address: ""
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user?.email) {
      const token = user.token || user.accessToken;
      axios.get(`http://localhost:8081/api/profile/${user.email}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(response => {
        if (response.data) {
          setProfile({
            phoneNumber: response.data.phoneNumber || "",
            address: response.data.address || ""
          });
        }
      })
      .catch(err => console.error("Eroare la încărcare:", err));
    }
  }, [user?.email]); 

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const token = user.token || user.accessToken;

    axios.put(`http://localhost:8081/api/profile/${user.email}`, profile, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => setMessage("Profil actualizat cu succes!"))
    .catch(() => setMessage("Eroare la salvare."));
  };

  if (!user) return <div className="container mt-5">Te rugăm să te loghezi.</div>;

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 m-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center mb-4">Actualizare Profil</h3>
        {message && <div className={`alert ${message.includes("succes") ? "alert-success" : "alert-danger"}`}>{message}</div>}
        <form onSubmit={handleSave}>
          <div className="mb-3">
            <label className="form-label fw-bold">Număr Telefon</label>
            <input 
              type="text" 
              name="phoneNumber" 
              className="form-control" 
              value={profile.phoneNumber} 
              onChange={handleChange} 
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Adresă</label>
            <textarea 
              name="address" 
              className="form-control" 
              value={profile.address} 
              onChange={handleChange}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100 fw-bold">Salvează</button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;