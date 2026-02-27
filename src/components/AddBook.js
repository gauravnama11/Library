import { useState } from "react";
import Swal from "sweetalert2";

export default function AddBook({ onAdd }) {
  const [book, setBook] = useState({
    title: '',
    author: '',
    category: '',
    status: 'available'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    if (!book.title || !book.author || !book.category) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: " Fields are empty",
      
      });

      return;
    }

    onAdd(book);
    setBook({ title: '', author: '', category: '', status: 'available' });
    Swal.fire({
  title: "Book Added",
  icon: "success",
  draggable: true
});
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-dark text-white">
          <h4 className="mb-0">📚 Add New Book</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="title" className="form-label fw-semibold">Book Title</label>
              <input
                type="text"
                id="title"
                name="title"
                className="form-control"
                value={book.title}
                onChange={handleChange}
                placeholder="Enter book title"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="author" className="form-label fw-semibold">Author</label>
              <input
                type="text"
                id="author"
                name="author"
                className="form-control"
                value={book.author}
                onChange={handleChange}
                placeholder="Enter author name"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="category" className="form-label fw-semibold">Category</label>
              <select
                id="category"
                name="category"
                className="form-select"
                value={book.category}
                onChange={handleChange}
              >
                <option value="" disabled>Select category</option>
                <option>Fiction</option>
                <option>Non-Fiction</option>
                <option>Science</option>
                <option>Technology</option>
                <option>History</option>
                <option>Biography</option>
              </select>
            </div>

            <button type="submit" className="btn btn-success w-100">
              Add Book
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
