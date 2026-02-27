import React from 'react'

export default function BookList({ books, onBorrow, onReturn,ondelete }) {
    return (
        <>
            <div className="container mt-5">
                <h2 className="mb-4 text-center">📚 Library Book List</h2>

                <div className="table-responsive">
                    <table className="table table-striped table-bordered table-hover align-middle">
                        <thead className="table-dark">
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th style={{ width: "150px" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.length > 0 ? (
                                books.map((book) => (
                                    <tr key={book.id}>
                                        <td>{book.title}</td>
                                        <td>{book.author}</td>
                                        <td>{book.category}</td>
                                        <td>
                                            {book.available ? (
                                                <span className="badge bg-success">Available</span>
                                            ) : (
                                                <span className="badge bg-danger">Borrowed</span>
                                            )}
                                        </td>

                                        <td>
                                            {book.available ? (
                                                <button
                                                    onClick={() => onBorrow(book.id)}
                                                    className="btn btn-sm btn-success me-2"
                                                >
                                                    Borrow
                                                </button>
                                                
                                            )
                                             : (
                                                <button
                                                    onClick={() => onReturn(book.id)}
                                                    className="btn btn-sm btn-warning ml-2 me-2"
                                                >
                                                    Return
                                                </button>
                                                
                                            )}
                                              <button className=' btn btn-danger btn-sm ' onClick={()=>ondelete(book.id)} >Delete</button>
                                               
                                        </td>
                                          

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center text-muted">
                                        No books available.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}
