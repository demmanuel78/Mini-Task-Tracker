# Mini Task Tracker

A small React app (Vite) to add, filter and persist tasks in localStorage.

## Setup

npm create vite@latest mini-task-tracker --template react
cd mini-task-tracker

1. Install dependencies:
```bash
npm install
```

2. Start dev server:
```bash
npm run dev
```

## Folder Structure
src/
 ├── components/
 │    ├── AddTask.jsx
 │    ├── TaskList.jsx
 │    └── Filter.jsx
 ├── App.jsx
 ├── App.css
 └── main.jsx


Open http://localhost:5173

## Tests

This project uses **vitest** + React Testing Library.

## Install test dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom

Run tests with:
```bash
npm test
```

The test suite includes at least one unit test that verifies adding a task updates the list.

## Features

- Add tasks with title + category
- Filter by category
- Persist tasks in localStorage
- Refocus input after add and remember last-used category
