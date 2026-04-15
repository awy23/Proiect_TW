import React, { useState } from "react";
import AuthService from "../services/auth.service";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [successful, setSuccessful] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage("");
    setSuccessful(false);

    if (password !== confirmPassword) {
      setMessage("Parolele nu coincid!");
      return;
    }

    AuthService.register(email, password).then(
      (response) => {
        setMessage("Cont creat cu succes! Te poți loga.");
        setSuccessful(true);
      },
      (error) => {
        const resData = error.response?.data;
        const resMessage = 
          (resData && resData.message) || 
          (typeof resData === 'object' ? JSON.stringify(resData) : resData) || 
          error.message || 
          error.toString();

        setMessage(resMessage);
        setSuccessful(false);
      }
    );
  };

  return (
    <div className="col-md-12">
      <div className="card card-container m-auto mt-5" style={{ maxWidth: "400px", padding: "20px" }}>
        <h3 className="text-center">Inregistrare</h3>
        <form onSubmit={handleRegister}>
          <div className="form-group mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Parola</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label>Confirma Parola</label>
            <input
              type="password"
              className="form-control"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary btn-block w-100">Creeaza Cont</button>

          {message && (
            <div className={`alert mt-3 ${successful ? "alert-success" : "alert-danger"}`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Register;