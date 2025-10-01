import React, { useState } from "react";
import { useTodoContext } from "./TodoContext";

export const AddTodo: React.FC = () => {
  const [text, setText] = useState<string>("");
  const addTodo = (value: string) => value;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task"
      />
      <button type="submit">Add</button>
    </form>
  );
};
