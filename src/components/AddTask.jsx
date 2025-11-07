// Import React and the necessary hooks
import React from "react";
import { useState, useRef, useEffect } from "react";

// Default list of categories for the dropdown
const DEFAULT_CATEGORIES = ["Work", "Personal", "Errand"];

export default function AddTask({ onAdd }) {

    // State: task title input value
    const [title, setTitle] = useState("");

    // State: category dropdown value: Initializes from localStorage if available, otherwise use the first default category
    const [category, setCategory] = useState(
        () => localStorage.getItem("lastCategory") || DEFAULT_CATEGORIES[0]
    );

    const inputRef = useRef();

    // Effect: Automatically focus the input field when the component loads
    useEffect(() => {
        inputRef.current?.focus(); // Focus input when page loads
    }, []);

    // Function: Handles adding a new task
    const handleAdd = () => {
        if (!title.trim()) return; // Ignore empty titles

        // Call the parent component's onAdd function (passed as prop)
        onAdd(title.trim(), category);

        // Reset the input field
        setTitle("");

        // Save the last used category in localStorage
        localStorage.setItem("lastCategory", category);

        // Refocus the input field for faster task entry
        inputRef.current?.focus();
    };

    // Function: Handles pressing Enter key to add task
    const handleKey = (e) => {
        if (e.key === "Enter") handleAdd(); // Add task on Enter key press
    };

    // UI: Input, Dropdown, and Add Button
    return (
        <div className="add-row">
            {/* Input field for task title */}
            <input
                ref={inputRef}                     
                placeholder="Enter task..."        
                value={title}                      
                onChange={(e) => setTitle(e.target.value)}  
                onKeyDown={handleKey}               
                aria-label="task-input"             
            />

            {/* Dropdown for selecting task category */}
            <select
                value={category}                    
                onChange={(e) => setCategory(e.target.value)}  
                aria-label="category-select"       
            >
                {DEFAULT_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                ))}
            </select>

            {/* Button to add task */}
            <button onClick={handleAdd} aria-label="add-button">
                Add
            </button>
        </div>
    );
}
