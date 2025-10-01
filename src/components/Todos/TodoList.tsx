import React, { Component } from "react";
import { Todo, fetchTodos } from "./mockApi";

interface State {
  todos: Todo[];
}

export const TodoList = ({ todos }: { todos: Todo[] }) => {
  return (
    <div>
      <h2>To-Do List</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
};
