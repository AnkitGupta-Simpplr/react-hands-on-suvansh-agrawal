import React, { useState } from "react";
import { TodoList } from "./TodoList";
import { TodoInput } from "./TodoInput";
import { Todo } from "./mockApi";

export const TodoApp: React.FC = () => {
  const [todos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {};

  return (
    <div>
      <h1>Todo - Life cycle</h1>
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} />
    </div>
  );
};
