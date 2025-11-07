import React from "react";

export default function TaskList({ tasks, onToggle }) {
    // Handle empty or undefined task list
    // If no tasks exist, show a simple message instead of an empty list
    if (!tasks || tasks.length === 0)
        return <p className="muted">No tasks found</p>;

    // Render the list of tasks
    return (
        <ul className="tasks" aria-label="task-list">
            {/* Loop through each task and render its details */}
            {tasks.map((task) => (
                <li key={task.id} className="task">
                    <div className="task-left">
                        {/* Checkbox for marking task as complete/incomplete */}
                        <input
                            type="checkbox"
                            checked={!!task.completed}              
                            onChange={() => onToggle(task.id)}       
                            aria-label={`toggle-${task.id}`}         
                        />

                        {/* Task text and category display */}
                        <div>
                            {/* Task title — gets a 'completed' class if the task is done */}
                            <div
                                className={`task-title ${
                                    task.completed ? "completed" : ""
                                }`}
                            >
                                {task.title}
                            </div>

                            {/* Category label below the title */}
                            <div className="category">{task.category}</div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );
}
