import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import EventsListPage from './features/events/EventsListPage';
import EventForm from './features/events/EventForm';

function Login() { return <h1>Login</h1>; }
function Register() { return <h1>Register</h1>; }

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
        <Route path="/" element={<EventsListPage />} />
        <Route path="/events/new" element={<EventForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
