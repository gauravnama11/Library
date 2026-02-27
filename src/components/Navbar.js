import React from 'react'
import { Link } from "react-router-dom";



export default function Navbar() {
	return (
		<>
			<nav className="navbar navbar-expand-lg navbar-dark bg-dark">
				<div className="container-fluid">
					<Link className="navbar-brand fw-bold" to="/">📚 Library Manager</Link>
					<button
						className="navbar-toggler"
						type="button"
						data-bs-toggle="collapse"
						data-bs-target="#navbarNav"
						aria-controls="navbarNav"
						aria-expanded="false"
						aria-label="Toggle navigation"
					>
						<span className="navbar-toggler-icon"></span>
					</button>
					<ul className="navbar-nav ms-auto">
						<li className="nav-item">
							<Link to="/about" className="nav-link active" aria-current="page" >About us</Link>
						</li>
					</ul>
					<ul className="navbar-nav ms-auto">
						<li className="nav-item">
							<Link to="/contact" className="nav-link active" aria-current="page" >Contact  us</Link>
						</li>
					</ul>
					<div className="collapse navbar-collapse" id="navbarNav">
						<ul className="navbar-nav ms-auto">
							<li className="nav-item">
								<Link to="/" className="nav-link active" aria-current="page" href="#">Home</Link>
							</li>
							<li className="nav-item">
								<Link to="/books" className="nav-link" href="#">Books</Link>
							</li>
							<li className="nav-item">
								<Link to="/member" className="nav-link" href="#">Members</Link>
							</li>
							<li className="nav-item">
								<Link to="borrowed" className="nav-link" href="#">Borrowed Books</Link>
							</li>
							<li className="nav-item">
								<Link to="/add" className="nav-link" href="#">Add Book</Link>
							</li>
						</ul>
					</div>
				</div>
			</nav>


		</>
	)
}
