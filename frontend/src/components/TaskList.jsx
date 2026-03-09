import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
  logout,
} from "../services/api";
import { FiLogOut, FiPlus, FiTrash2, FiCheckCircle } from "react-icons/fi";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      setError("Não foi possível carregar as tarefas.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTask = await createTask({ title, completed: false });
      setTasks((prevTasks) => [newTask, ...prevTasks]); // Nova tarefa no topo
      setTitle("");
    } catch (error) {
      setError("Falha ao adicionar tarefa.");
    }
  };

  const handleToggleTask = async (id, currentStatus) => {
    try {
      const updatedTask = await updateTask(id, { completed: !currentStatus });
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task.id === id ? updatedTask : task)),
      );
    } catch (error) {
      console.error("Erro ao atualizar tarefa:", error);
      setError("Falha ao atualizar o status da tarefa.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black py-12 px-4 font-sans text-slate-200">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 tracking-tight">
              Focus
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Organize seu fluxo de trabalho
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-red-500/20 border border-slate-700 hover:border-red-500/50 text-slate-300 hover:text-red-400 rounded-xl transition-all duration-300 group"
          >
            <FiLogOut className="group-hover:translate-x-1 transition-transform" />
            <span className="font-medium">Sair</span>
          </button>
        </header>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative group mb-10">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative flex gap-2 bg-slate-900 p-2 rounded-2xl border border-slate-700">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="O que precisa ser feito?"
              className="flex-1 bg-transparent px-4 py-3 outline-none text-slate-100 placeholder:text-slate-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all active:scale-95"
            >
              <FiPlus size={20} />
              <span>Adicionar</span>
            </button>
          </div>
        </form>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6 text-center animate-pulse">
            {error}
          </div>
        )}

        {/* Task List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center py-20 gap-4">
              <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-slate-500 animate-pulse">
                Sincronizando tarefas...
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center justify-between bg-slate-800/40 backdrop-blur-sm p-5 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800/60 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleToggleTask(task.id, task.completed)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      task.completed
                        ? "border-cyan-500 bg-cyan-500/20"
                        : "border-slate-600 group-hover:border-cyan-500"
                    }`}
                  >
                    <FiCheckCircle
                      className={`transition-colors ${
                        task.completed
                          ? "text-cyan-500"
                          : "text-transparent group-hover:text-cyan-500/30"
                      }`}
                    />
                  </button>
                  <span
                    className={`font-medium transition-colors ${
                      task.completed
                        ? "text-slate-500 line-through"
                        : "text-slate-200 group-hover:text-white"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                <button
                  onClick={() => handleDelete(task.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            ))
          )}

          {!loading && tasks.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-slate-800 rounded-3xl">
              <p className="text-slate-500">
                Sua lista está limpa. Aproveite o dia! ☕
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
