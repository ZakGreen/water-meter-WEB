import { Link, Navigate, Route, Routes } from "react-router-dom";

import CreateReadingPage from "./pages/CreateReadingPage.jsx";
import ListReadingsPage from "./pages/ListReadingsPage.jsx";
import ViewReadingPage from "./pages/ViewReadingPage.jsx";
import EditReadingPage from "./pages/EditReadingPage.jsx";

export default function App() {
  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <header style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <Link to="/create">Добавить</Link>
        <Link to="/readings">Список показаний (журнал)</Link>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/readings" replace />} />
        <Route path="/create" element={<CreateReadingPage />} />
        <Route path="/readings" element={<ListReadingsPage />} />
        <Route path="/readings/:id" element={<ViewReadingPage />} />
        <Route path="/readings/:id/edit" element={<EditReadingPage />} />
      </Routes>
    </div>
  );
}