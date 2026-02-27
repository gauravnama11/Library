import axios from 'axios';

const API_URL = 'http://localhost:5000/books';

export const getBooks = () => axios.get(API_URL);
export const addBook = (book) => axios.post(API_URL, book);
export const updateBookStatus = (id, status) => axios.put(`${API_URL}/${id}`, { status });
export const deleteBook = (id) => axios.delete(`${API_URL}/${id}`);