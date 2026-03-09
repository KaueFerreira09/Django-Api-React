import { Routes, Route } from "react-router-dom"; // Removido o 'BrowserRouter as Router'
import "./App.css";
import TaskList from "./components/TaskList";
import LoginPage from "./components/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    // Removido a tag <Router>
    <Routes>
      {/* Rota de Login (Pública) */}
      <Route path="/login" element={<LoginPage />} />

      {/* Rota da Lista de Tarefas (Protegida) */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <TaskList />
          </ProtectedRoute>
        }
      />
    </Routes>
    // Removido a tag </Router>
  );
}

export default App;
