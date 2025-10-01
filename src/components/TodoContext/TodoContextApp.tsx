import React from "react";
import { TodoProvider } from "./TodoContext";
import { TodoList } from "./TodoList";
import { AddTodo } from "./AddTodo";

export const TodoContextApp: React.FC = () => {
  return (
    <TodoProvider>
      <div>
        <h1>To-Do App</h1>
        <AddTodo />
        <TodoList />
      </div>
    </TodoProvider>
  );
};
