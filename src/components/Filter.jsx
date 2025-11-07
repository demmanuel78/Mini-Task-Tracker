import React from "react";

// Define available categories for filtering
const CATEGORIES = ["All", "Work", "Personal", "Errand"];

export default function Filter({ selected, onSelect }) {
    // The component receives two props:
    // selected → current selected category (e.g., "All")
    // onSelect → callback function to update selected category in parent (App.jsx)

    return (
        <div style={{ marginBottom: 12 }}>
            {/* Label text before dropdown */}
            <label style={{ marginRight: 8 }}>Filter:</label>

            {/* Dropdown menu for selecting a category */}
            <select
                value={selected}                     
                onChange={(e) => onSelect(e.target.value)} 
                aria-label="filter-select"            
            >
                {/* Generate <option> for each category */}
                {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                        {c}
                    </option>
                ))}
            </select>
        </div>
    );
}
