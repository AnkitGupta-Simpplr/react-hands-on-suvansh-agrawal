import React from "react";
// import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

export const ErrorBoundaryApp: React.FC = () => {
  return (
    <div>
      <h1>Welcome to the Error Boundary Demo</h1>
      <BuggyComponent />
    </div>
  );
};
