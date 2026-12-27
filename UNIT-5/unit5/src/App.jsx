// import { useState,useEffect } from "react";
// function App(){
//   const [users,setUsers] = useState([]);
//   const [search,setSearch] = useState("");
//   const[loading,setLoading] = useState(true);
//   const[error,setError] = useState(null);
//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json())
//     .then(data => {
//       setUsers(data);
//       setLoading(false);
//     })
//     .catch(err => {
//       setError(err.message);
//       setLoading(false);
//     })
//   }, [])
//   if(loading) {
//     return <h1>Loading...</h1>
//   }
//   if(error) {
//     return <h1>{error}</h1>
//   }
//   function handleSearch(e) {
//     e.preventDefault();
//     const filtered = users.filter(user => user.name.toLowerCase().includes(search.toLowerCase()));
//     setUsers(filtered);
//   }
//   return (
//     <div>
//       <h1>Users List</h1>
//       <ul>
//         {users.map(user => (
//           <li key={user.id}>
//             <div>{user.name}</div>
//             <div>{user.email}</div>
//             <div>{user.phone}</div>
//             <div>{user.city}</div>
//           </li>
//         ))}
//       </ul>
//       <h2>Find By Name: </h2>
//       <form onSubmit={handleSearch}>
//         <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
//         <button type="submit">Search</button>
//       </form>
//     </div>
//   )
// }
// export default App;


// function Home(){
//   const [products,setProducts] = useState([]);
//   const [loading,setLoading] = useState(true);
//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//     .then(res => res.json())
//     .then(data => {
//       setProducts(data);
//       setLoading(false);
//     })
//     .catch(err => {
//       console.error(err);
//       setLoading(false);
//     })
//   }, []);
//   if(loading){
//     return <h1>Loading...</h1>
//   }
//   return(
//     <div>
//       <h1>Products</h1>
//       <ul>
//         {products.map(product => (
//           <li key={product.id}>
//             <Link to={`/product/${product.id}`}>
//               {product.title}
//             </Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// function App(){
//   return(
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/product/:id" element={<ProductDetails />} />
//       </Routes>
//     </BrowserRouter>
//   )
// }
// export default App;



import { useQuery, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const client = new QueryClient();

function Dashboard() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Failed");
      return res.json();
    },
    staleTime: 45000
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error fetching students!</h2>;

  return (
    <div>
      <h1>Student Dashboard</h1>

      <button onClick={() => refetch()}>Refresh</button>
      <Link to="/about">Go to About</Link>

      {data.map(student => (
        <div key={student.id}>
          <h3>{student.name}</h3>
          <p>{student.email}</p>
          <p>{student.address.city}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>About Page</h1>
      <Link to="/">Back to Dashboard</Link>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;