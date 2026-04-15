import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';

const Navbar = () => {
  const navigate = useNavigate();
  
  const user = AuthService.getCurrentUser();
  const isLoggedIn = !!user;
  const isAdmin = user && user.role === 'ROLE_ADMIN';

  const handleLogout = () => {
    AuthService.logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark px-3">
      <Link to={isLoggedIn ? "/books" : "/login"} className="navbar-brand">LibraryApp</Link>
      
      <div className="navbar-nav me-auto">
        {isLoggedIn && (
          <>
            <li className="nav-item">
              <Link to="/books" className="nav-link">Cărți</Link>
            </li>
            
            <li className="nav-item">
              <Link to="/authors" className="nav-link">Autori</Link>
            </li>

            {isAdmin && (
              <li className="nav-item">
                <Link to={"/add-book"} className="nav-link">
                  Adaugă Carte
                </Link>
              </li>
            )}
            <li className="nav-item">
              <Link to="/feedback" className="nav-link">Feedback</Link>
            </li>
          </>
        )}
      </div>

      <div className="navbar-nav ms-auto">
        {isLoggedIn ? (
          <>
            {}
            <li className="nav-item">
              <Link to="/edit-profile" className="nav-link">
                Profilul Meu
              </Link>
            </li>
            <li className="nav-item">
              <button className="nav-link btn btn-link" onClick={handleLogout}>Logout</button>
            </li>
          </>
        ) : (
          <>
            <li className="nav-item"><Link to="/login" className="nav-link">Login</Link></li>
            <li className="nav-item"><Link to="/register" className="nav-link">Register</Link></li>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;