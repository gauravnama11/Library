import React from "react";

export default function AboutUs() {
  return (
    <div className="container my-5">
      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="text-success fw-bold">About Our Library</h1>
        <p className="text-muted mt-3">
          Welcome to the Digital Library Management System — where knowledge meets technology.
        </p>
      </div>

      {/* Mission Section */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://www.voicesofruralindia.org/wp-content/uploads/2020/11/ylswjsy7stw-1536x901.jpg"
            alt="Library"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6 mt-4 mt-md-0">
          <h3 className="text-secondary fw-semibold mb-3">Our Mission</h3>
          <p className="text-muted">
            Our goal is to make reading and knowledge accessible to everyone through a modern, 
            easy-to-use digital platform. We aim to simplify book management, 
            borrowing, and cataloging for both librarians and readers.
          </p>
          <p className="text-muted">
            From managing thousands of books to tracking borrow history — our 
            Library Management System empowers institutions to focus on what matters most: learning.
          </p>
        </div>
      </div>

      {/* Values / Info Section */}
      <div className="row text-center">
        <h3 className="text-secondary mb-4">Why Choose Our Library</h3>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-success">📚 Large Collection</h5>
              <p className="card-text text-muted">
                Access a wide range of books across different genres and subjects, all in one place.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-success">💻 Digital Management</h5>
              <p className="card-text text-muted">
                Manage, track, and organize books efficiently through our user-friendly interface.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title text-success">🤝 User Friendly</h5>
              <p className="card-text text-muted">
                Designed for both librarians and readers with simplicity, clarity, and accessibility.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Quote */}
      <div className="text-center mt-5">
        <blockquote className="blockquote">
          <p className="mb-0 fst-italic">
            “A library is not a luxury but one of the necessities of life.”
          </p>
          <footer className="blockquote-footer mt-2">Henry Ward Beecher</footer>
        </blockquote>
      </div>
    </div>
  );
}
