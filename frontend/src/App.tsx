import React from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import "./styles.css";
import Dashboard from "./pages/Dashboard";
import CorridasPage from "./pages/CorridasPage";
import CadastroPage from "./pages/CadastroPage";
import MotoristasPage from "./pages/MotoristasPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <div className="glass" style={{ padding: 24 }}>
          <h1 className="title">TransFlow</h1>
          <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }}>
            <aside className="card" style={{ padding: 12 }}>
              <nav style={{ display: "grid", gap: 8 }}>
                <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/">Dashboard</NavLink>
                <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/corridas">Corridas</NavLink>
                <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/cadastro">Cadastro</NavLink>
                <NavLink className={({ isActive }) => `navlink ${isActive ? "active" : ""}`} to="/motoristas">Motoristas</NavLink>
              </nav>
            </aside>
            <main>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/corridas" element={<CorridasPage />} />
                <Route path="/cadastro" element={<CadastroPage />} />
                <Route path="/motoristas" element={<MotoristasPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}