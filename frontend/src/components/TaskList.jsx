import React, { useState, useEffect } from "react";

export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const loadTasks = () => {
        // Lógica para carregar as tarefas
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Lógica para adicionar uma nova tarefa
    };

    const deleteTask = (id) => {
        // Lógica para deletar uma tarefa
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <div>
            <h1>Task List</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button type="submit">Add Task</button>
            </form>
            <ul>
                {tasks.map((task) => (
                    <li key={task.id}>
                        <span>{task.title}</span>
                        <button onClick={() => deleteTask(task.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}