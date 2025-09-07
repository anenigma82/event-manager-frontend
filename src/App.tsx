// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function Home() {
  return <h1>Events (coming soon)</h1>;
}
function Login() {
  return <h1>Login</h1>;
}
function Register() {
  return <h1>Register</h1>;
}
function NewEvent() {
  return <h1>New Event</h1>;
}
function EventDetail() {
  return <h1>Event Detail</h1>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
        <Link to="/">Home</Link>
        <Link to="/events/new">New Event</Link>
        <span style={{ marginLeft: 'auto' }}>
          <Link to="/login">Login</Link> · <Link to="/register">Register</Link>
        </span>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events/new" element={<NewEvent />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
