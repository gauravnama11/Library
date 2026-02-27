export default function Home() {
  return (
  <>
  
    <section className="bg-secondary text-white text-center py-5 my-2">
    <div className="container">
      <h1 className="display-5 fw-bold">Welcome to the Library Management System</h1>
      <p className="lead mt-3">
        Easily manage books, members, and borrowing records — all in one place.
      </p>
      <a href="#" class="btn btn-light btn-lg mt-3">Explore Books</a>
    </div>
  </section>

  <section className="py-5">
    <div className="container">
      <h2 className="text-center mb-4 fw-bold">Book Categories</h2>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" class="card-img-top" alt="Fiction"/>
            <div className="card-body text-center">
              <h5 className="card-title">Fiction</h5>
              <p className="card-text">Discover stories that ignite your imagination and take you on adventures.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" class="card-img-top" alt="Science"/>
            <div className="card-body text-center">
              <h5 className="card-title">Science & Technology</h5>
              <p className="card-text">Explore the wonders of science, innovation, and technological progress.</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <img src="https://images.unsplash.com/photo-1553729459-efe14ef6055d" class="card-img-top" alt="History"/>
            <div className="card-body text-center">
              <h5 className="card-title">History</h5>
              <p  className="card-text">Learn from the past with historical books and biographies of great leaders.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  </>
  );
}