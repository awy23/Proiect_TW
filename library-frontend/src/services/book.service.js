import axios from "axios";
import AuthService from "./auth.service";

const API_URL = "http://localhost:8081/api/books";

const getAuthHeader = () => {
  const user = AuthService.getCurrentUser();
  if (user && user.token) {
    return { Authorization: "Bearer " + user.token };
  }
  return {};
};

const getAllBooks = () => axios.get(API_URL, { headers: getAuthHeader() });

const getBookById = (id) => axios.get(`${API_URL}/${id}`, { headers: getAuthHeader() });

const createBook = (data) => axios.post(API_URL, data, { headers: getAuthHeader() });

const updateBook = (id, data) => axios.put(`${API_URL}/${id}`, data, { headers: getAuthHeader() });

const deleteBook = (id) => axios.delete(`${API_URL}/${id}`, { headers: getAuthHeader() });

export default { getAllBooks, getBookById, createBook, updateBook, deleteBook };