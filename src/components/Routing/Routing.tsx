import "./Routing.css";

export const Routing = () => {
  return (
    <div className="task-list">
      <ul>
        <li>
          Create a new link (My Problem) in the sidebar with route{" "}
          <code style={{ color: "grey" }}>/myProblem</code> and implement a
          navigation component that automatically redirects to{" "}
          <code style={{ color: "grey" }}>/problem1</code>
        </li>
        <li>
          Create a new dynamic route{" "}
          <code style={{ color: "grey" }}>problem/:id</code> and add it to the
          sidebar navigation. Implement a ProblemDetail component that captures
          and displays the route parameter 'id'.
        </li>
        <li>
          Create a default <code style={{ color: "grey" }}>404</code> route that
          will handle and display a message for all undefined routes
        </li>
      </ul>
    </div>
  );
};
