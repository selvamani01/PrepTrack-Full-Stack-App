import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddRecord from "./pages/AddRecord";

export default function App() {
  const userId = localStorage.getItem("userId");

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected */}
        <Route
          path="/dashboard"
          element={userId ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/add"
          element={userId ? <AddRecord /> : <Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
}