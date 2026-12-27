import { useState } from "react";
import {
  BrowserRouter, Routes, Route,
  Navigate, Link, useNavigate
} from "react-router-dom";

function Login({ setUser }) {
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  function login(e) {
    e.preventDefault();
    setUser(role);
    navigate("/");
  }

  return (
    <form onSubmit={login}>
      <h2>Login</h2>

      <select onChange={e => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="faculty">Faculty</option>
        <option value="admin">Admin</option>
      </select>

      <button>Login</button>
    </form>
  );
}

function Home({ user, setUser }) {
  if (!user) return <Navigate to="/login" />;

  return (
    <div>
      <h2>Welcome {user}</h2>

      {user === "student" && <Link to="/student">Student Dashboard</Link>}
      {user === "faculty" && <Link to="/faculty">Faculty Profile</Link>}
      {user === "admin" && <Link to="/admin">Admin Dashboard</Link>}

      <br />
      <button onClick={() => setUser(null)}>Logout</button>
    </div>
  );
}

function Protected({ user, role, children }) {
  if (!user) return <Navigate to="/login" />;
  if (user !== role) return <Navigate to="/" />;

  return children;
}

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setUser={setUser} />} />

        <Route path="/" element={<Home user={user} setUser={setUser} />} />

        <Route path="/student" element={
          <Protected user={user} role="student">
            <h1>Student Dashboard</h1>
          </Protected>
        } />

        <Route path="/faculty" element={
          <Protected user={user} role="faculty">
            <h1>Faculty Profile</h1>
          </Protected>
        } />

        <Route path="/admin" element={
          <Protected user={user} role="admin">
            <h1>Admin Dashboard</h1>
          </Protected>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;