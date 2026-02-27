import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import Home from "./components/Home";
import Borrowed from "./components/BorrowedBooks";
import axios from "axios";
import { useEffect } from "react";
import { getBooks, addBook, updateBookStatus, deleteBook } from "./components/services/service";
import MemberPage from "./components/Member";
import AboutPage from "./components/About";
import ContactPage from "./components/Conact";
import Footer from "./components/Footer";
import Swal from "sweetalert2";
import { getMember, addMember, updatMember, deleteMember } from "./components/services/Member";




export default function App() {

  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);



  //Bokks Function   
  console.log(books);
  const handleBorrow = (id) => {
    setBooks(
      books.map((b) =>
        b.id === id ? { ...b, available: false } : b
      )
    );
  };

  const handleReturn = (id) =>
    setBooks(books.map((b) => (b.id === id ? { ...b, available: true } : b)));

  const fetchBooks = () => {
    getBooks()
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  };


  useEffect(() => {
    fetchBooks();

  }, []);


  const handleAdd = (book) => {
    addBook(book).then(fetchBooks);
  };

  const deleteBook2 = (id) => {
    deleteBook(id)
      .then(() => fetchBooks())
      .catch(err => console.log(err));
   


  }

  //Members function
  const fetchMembers = () => {
    getMember()
      .then(res => setMembers(res.data))
      .catch(err => console.log(err));

  }


  useEffect(() => {
    fetchMembers();
    console.log(members)
  }, [])

   const addMember2 =(members)=>{
       addMember(members).then(fetchMembers)
   }


   const deletemember=(id)=>{
    deleteMember(id)
    .then(()=>fetchMembers())
    .catch(err=> console.log(err));
   }

  return (

    <Router>
      <Navbar />
      <div className="max-w-5xl mx-auto mt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/books"
            element={
              <BookList
                books={books}
                onBorrow={handleBorrow}
                onReturn={handleReturn}
                ondelete={deleteBook2}
              />
            }
          />
          <Route path="/borrowed" element={<Borrowed books={books} onReturn={handleReturn} />} />
          <Route path="/add" element={<AddBook onAdd={handleAdd} />} />
          <Route path="/member" element={<MemberPage addMember1={addMember2} ondelete={deletemember} mem ={members}/>}></Route>
          <Route path="/about" element={<AboutPage />}></Route>
          <Route path="/contact" element={<ContactPage />}></Route>

        </Routes>

      </div>

    </Router>
  );
}