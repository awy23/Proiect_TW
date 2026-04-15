import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookList from "./pages/BookList";
import AddBook from "./pages/AddBook";
import Feedback from "./pages/Feedback";
import EditBook from "./pages/EditBook";
import AuthorList from "./pages/AuthorList";
import AddAuthor from "./pages/AddAuthor";
import EditAuthor from "./pages/EditAuthor";
import EditProfile from "./pages/EditProfile";
function App() {
  return (
    <div>
      <Navbar />
      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/edit-book/:id" element={<EditBook />} />
          <Route path="/authors" element={<AuthorList />} />
          <Route path="/add-author" element={<AddAuthor />} />
          <Route path="/edit-author/:id" element={<EditAuthor />} />
          <Route path="/edit-profile" element={<EditProfile />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;