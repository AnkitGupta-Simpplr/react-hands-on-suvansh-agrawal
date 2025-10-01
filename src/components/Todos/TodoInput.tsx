import React, { useState } from "react";

interface Props {
  addTodo: (text: string) => void;
}

export const TodoInput: React.FC<Props> = ({ addTodo }) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {};
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a new to-do"
      />
      <button type="submit">Add To-Do</button>
    </form>
  );
};
