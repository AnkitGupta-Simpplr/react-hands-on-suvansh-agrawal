import React, { ReactNode } from "react";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
}

// TODO: create context here
// const TodoContext = {};

export const useTodoContext = () => {
  const context = {};
  return context;
};

export const TodoProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  // const [todos, setTodos] = useState<Todo[]>([]);

  // const addTodo = (text: string) => {
  // TODO: Implement adding a new todo
  // };

  // const toggleTodo = (id: number) => {
  // TODO: Implement toggling todo completion
  // };

  // const removeTodo = (id: number) => {
  // TODO: Implement removing a todo
  // };

  return <>{children}</>;
};
