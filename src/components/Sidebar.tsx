import React from "react";
import { Link } from "react-router-dom";

export const Sidebar: React.FC = () => {
  return (
    <nav className="sidebar">
      <ul>
        <li>
          <Link to="/">Introduction</Link>
        </li>
        <li>
          <Link to="/problem1">State management</Link>
        </li>
        <li>
          <Link to="/problem2">Form validation</Link>
        </li>
        <li>
          <Link to="/problem3">Component lifecycle</Link>
        </li>
        <li>
          <Link to="/problem4">Routing</Link>
        </li>
        <li>
          <Link to="/problem5">Weather app</Link>
        </li>
        <li>
          <Link to="/problem6">React Context</Link>
        </li>
        <li>
          <Link to="/problem7">Error Boundary</Link>
        </li>
        <li>
          <Link to="/problem8">Optimise re-rendering</Link>
        </li>
        <li>
          <Link to="/problem9">Nested Folders</Link>
        </li>
        <li>
          <Link to="/problem10">Tri-state Checkbox</Link>
        </li>
        <li>
          <Link to="/problem11">Pagination</Link>
        </li>
      </ul>
    </nav>
  );
};
