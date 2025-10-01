import React from "react";
import { Todo } from "./TodoContext";

interface Props {
  todo: Todo;
}

export const TodoItem: React.FC<Props> = ({ todo }) => {
  return (
    <li className="todoItem">
      <span
        className={todo.completed ? "completed" : ""}
        onClick={() => undefined}
      >
        {todo.text}
      </span>
      <button onClick={() => undefined}>Remove</button>
    </li>
  );
};
