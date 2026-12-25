import Profile from "./components/Profile";
// import StudentCard from "./components/StudentCard";
// function App(){
//   return(
//     <>
//     <h1>Hello World</h1>
//     <StudentCard/>
//     </>
//   )
// }
// export default App;

// function App() {
//     const books = [
//     { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
//     { id: 2, title: "Atomic Habits", author: "James Clear" },
//     { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki" },
//     { id: 4, title: "Ikigai", author: "Hector Garcia" }
//   ];
//   return(
//     <>
//     <h1>Book List</h1>
//     {books.map((book) => 
//       <li key={book.id}>
//         <h2>{book.title}</h2>
//         <p>Author: {book.author}</p>
//       </li>
//     )}
//     </>
//   )
// }
// export default App;

function App() {
  return (
    <>
      <Profile />
    </>
  );
}

export default App;