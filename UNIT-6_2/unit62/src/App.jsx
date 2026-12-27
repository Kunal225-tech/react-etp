import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import {
  addBook,
  removeBook,
  issueBook,
  returnBook
} from "./bookSlice";

function App() {
  const books = useSelector(state => state.book);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const total = books.length;
  const issued = books.filter(b => !b.available).length;
  const available = books.filter(b => b.available).length;

  return (
    <div>
      <h1>Library Management</h1>

      <input
        placeholder="Book Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Author"
        value={author}
        onChange={e => setAuthor(e.target.value)}
      />

      <button onClick={() => {
        if (!title || !author) return;

        dispatch(addBook({
          id: Date.now(),
          title,
          author,
          available: true
        }));

        setTitle("");
        setAuthor("");
      }}>
        Add Book
      </button>

      <h3>Total Books: {total}</h3>
      <h3>Issued Books: {issued}</h3>
      <h3>Available Books: {available}</h3>

      {books.map(book => (
        <div key={book.id}>
          <h3>{book.title} - {book.author}</h3>

          <p>
            Status: {book.available ? "Available" : "Issued"}
          </p>

          <button onClick={() => dispatch(removeBook(book.id))}>
            Remove
          </button>

          {book.available ? (
            <button onClick={() => dispatch(issueBook(book.id))}>
              Issue
            </button>
          ) : (
            <button onClick={() => dispatch(returnBook(book.id))}>
              Return
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;