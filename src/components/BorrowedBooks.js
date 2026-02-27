import BookList from "../components/BookList";

export default function Borrowed({ books, onReturn }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl text-center font-bold my-2 me-2">Borrowed Books</h1>
      <BookList books={books.filter((b) => !b.available)} onReturn={onReturn} />
    </div>
  );
}
    