import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, beforeEach } from "vitest";
import App from "./App";

// Mock localStorage so tests don't crash in Node
beforeEach(() => {
  global.localStorage = {
    store: {},
    getItem(key) {
      return this.store[key] || null;
    },
    setItem(key, value) {
      this.store[key] = String(value);
    },
    removeItem(key) {
      delete this.store[key];
    },
    clear() {
      this.store = {};
    },
  };
});

test("adds a task and updates the list", () => {
  render(<App />);
  const input = screen.getByPlaceholderText(/enter task/i);
  const addButton = screen.getByText(/add/i);

  fireEvent.change(input, { target: { value: "Test Task" } });
  fireEvent.click(addButton);

  expect(screen.getByText("Test Task")).toBeInTheDocument();
});
