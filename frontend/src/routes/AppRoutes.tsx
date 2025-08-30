import { Routes, Route, Link } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import RoleRoute from "./RoleRoute";
import Home from "@pages/Home";
import Login from "@pages/Login";
import Expedientes from "@pages/Expedientes";
import Revisar from "@pages/Revisar";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #ccc" }}>
      <Link to="/">Inicio</Link>
      <Link to="/expedientes">Expedientes</Link>
      <Link to="/revisar">Revisar</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}

export function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route path="/expedientes" element={<Expedientes />} />
          <Route element={<RoleRoute role="coordinador" />}>
            <Route path="/revisar" element={<Revisar />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
