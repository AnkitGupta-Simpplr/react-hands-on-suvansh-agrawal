import React from "react";
import { Counter } from "./Counter";

export const CounterApp: React.FC = () => {
  const count = 0;
  const handleClick = () => undefined;

  return (
    <div>
      <h1>State Management</h1>
      <Counter
        count={count}
        onIncrement={handleClick}
        onDecrement={handleClick}
      />
    </div>
  );
};

export default CounterApp;
