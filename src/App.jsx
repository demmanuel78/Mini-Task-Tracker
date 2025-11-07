
import React, { useState, useEffect } from "react";

// Import child components
import AddTask from "./components/AddTask";
import Filter from "./components/Filter";
import TaskList from "./components/TaskList";
import "./App.css";


export default function App() {
    // State: Task list : Initialize with data from localStorage (if available)
    // The function version of useState ensures this runs only once
    const [tasks, setTasks] = useState(() => {
        try {
            const s = localStorage.getItem("tasks");
            return s ? JSON.parse(s) : []; // Load existing tasks or start empty
        } catch {
            return [];
        }
    });

  
    // State: Category filter: Keeps track of the selected category filter
    const [categoryFilter, setCategoryFilter] = useState("All");

    // Side Effect: Save tasks to localStorage whenever they change
    useEffect(() => {
        try {
            localStorage.setItem("tasks", JSON.stringify(tasks));
        } catch {
            // Do nothing if localStorage is unavailable (e.g., private mode)
        }
    }, [tasks]); // Runs every time tasks update

    // Function: Add a new task
    const handleAddTask = (title, category) => {
        const newTask = { id: Date.now(), title, category, completed: false };
        setTasks((prev) => [...prev, newTask]); // Append new task to existing list
    };

    // Function: Toggle task completion
    const toggleCompletion = (id) => {
        setTasks((prev) =>
            prev.map((t) =>
                t.id === id ? { ...t, completed: !t.completed } : t
            )
        );
    };

    // Derived Data: Filtered tasks based on selected category
    const filteredTasks =
        categoryFilter === "All"
            ? tasks
            : tasks.filter((t) => t.category === categoryFilter);

    // UI Structure
    return (
        <div className="app">
            <header>
                <h1> Organize Your Day — Mini Task Tracker</h1>
            </header>

            <main>
                <AddTask onAdd={handleAddTask} />

                {/* Dropdown for selecting category filter */}
                <Filter
                    selected={categoryFilter}
                    onSelect={setCategoryFilter}
                />

                {/* Display list of tasks (filtered) */}
                <TaskList tasks={filteredTasks} onToggle={toggleCompletion} />
            </main>

            <footer>
                <p className="muted">
                    Tasks are saved to localStorage &amp; last category is
                    remembered.
                </p>
            </footer>
        </div>
    );
}
