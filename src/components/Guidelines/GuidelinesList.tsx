export const StateGuidelines = () => (
  <div className="task-list">
    <h2>Counter Example Task</h2>
    <p>
      Complete the counter example by making the increment and decrement buttons
      functional:
    </p>
    <ul>
      <li>
        When you click the <strong>+</strong> button, the count should increase.
      </li>
      <li>
        When you click the <strong>-</strong> button, the count should decrease.
      </li>
      <li>The count should never go negative.</li>
    </ul>
  </div>
);

export const ValidationGuideline = () => (
  <div className="task-list">
    <h2>Validation Example Task</h2>
    <p>Complete the validation example with the following requirements:</p>
    <ul>
      <li>Both fields are required for submitting the form.</li>
      <li>
        If any field remains empty and you press submit, display the message
        below the field: <strong>&lt;fieldname&gt; is required</strong>.
      </li>
      <li>
        For the email field, if the pattern does not match a valid email format,
        an alert should be shown.
      </li>
    </ul>
  </div>
);

export const LifeCycleGuideline = () => (
  <div className="task-list">
    <h1>Todo App Project Guidelines</h1>
    <p>
      This is a small Todo app that you need to complete. Your tasks include the
      following:
    </p>
    <ul>
      <li>Write the logic for adding todos.</li>
      <li>Handle the submission of todos.</li>
      <li>Ensure the input field is cleared after submitting a todo.</li>
      <li>
        Fetch todos from the provided mock API and add the response to the
        initial list of todos.
      </li>
    </ul>
    <p>Please follow these guidelines to complete the project successfully.</p>
  </div>
);

export const WeatherAppGuideline = () => (
  <div className="task-list">
    <h1>Weather App Project Guidelines</h1>
    <p>
      This project tests your ability to fetch data from an API and how you
      display it in HTML. Your tasks include the following:
    </p>
    <ul>
      <li>Fix the API to fetch weather data.</li>
      <li>Complete the logic for the city search input.</li>
      <li>Complete the weather card to display the fetched weather data.</li>
      <li>
        If the API returns an error indicating that the city doesn't exist,
        display an appropriate error message.
      </li>{" "}
    </ul>
    <p>
      Please ensure all tasks are completed to create a functional and
      user-friendly weather app.
    </p>
  </div>
);

export const ContextTodoGuideline = () => (
  <div className="task-list">
    <h1>React Context Todo App Project Guidelines</h1>
    <p>
      This project tests your knowledge of React context. Your tasks include the
      following:
    </p>
    <ul>
      <li>
        Implement the logic for adding, removing, and toggling todos within the
        context.
      </li>
      <li>
        Handle the form for adding todos, ensuring you use the methods provided
        by the context to add and update todos.
      </li>
      <li>List the todos by extracting them from the context.</li>
    </ul>
    <p>
      Ensure all tasks are completed to create a fully functional todo app
      utilizing React context.
    </p>
  </div>
);

export const ErrorBoundaryGuideline = () => (
  <div className="task-list">
    <h1>Error Boundary Test Project Guidelines</h1>
    <p>
      This test evaluates your ability to handle errors using an error boundary.
      Your tasks include the following:
    </p>
    <ul>
      <li>Throw an error when the count reaches 5.</li>
      <li>Create an error boundary component to catch that error.</li>
      <li>
        Display "Something went wrong" in place of the component where the error
        occurs.
      </li>
    </ul>
    <p>
      Ensure all tasks are completed to demonstrate proper error handling in
      React.
    </p>
  </div>
);

export const OptimizeGuideLines = () => (
  <div className="task-list">
    {" "}
    <h1>Counts Component Render Guideline</h1>
    <p>The guideline for this project is very simple:</p>
    <p>
      Ensure that the counts component renders only once, no matter how the user
      interacts with the buttons in the app.
    </p>
  </div>
);

export const FoldersGuidelines = () => (
  <div className="task-list">
    <h1>Folder Structure App Project Guidelines</h1>
    <p>The task is to visualize a folder structure app.</p>
    <ul>
      <li>Your implementation should follow a recursive approach.</li>
      <li>Use the provided data structure to create the folder hierarchy.</li>
      <li>Incorporate the provided icons for folders and files.</li>
    </ul>
    <p>
      Ensure that the app correctly represents the nested structure and uses the
      appropriate icons for each type of item.
    </p>
  </div>
);

export const TristateCheckBoxGuideLines = () => (
  <div className="task-list">
    <h1>Tristate Checkbox Implementation Guidelines</h1>
    <p>
      Your task is to implement a tristate checkbox. A tristate checkbox is a
      parent checkbox that controls multiple sub-checkboxes. The behavior should
      be as follows:
    </p>
    <ul>
      <li>
        If all the sub-checkboxes are checked, the parent checkbox should be
        displayed as checked.
      </li>
      <li>
        If all the sub-checkboxes are unchecked, the parent checkbox should be
        displayed as unchecked.
      </li>
      <li>
        If some, but not all, sub-checkboxes are checked, the parent checkbox
        should display an intermediary state with a bar.
      </li>
      <li>
        If the parent checkbox is checked, all sub-checkboxes should be checked.
      </li>
      <li>
        If the parent checkbox is unchecked, all sub-checkboxes should be
        unchecked.
      </li>
    </ul>
    <p>
      Ensure the implementation accurately reflects the state of the
      sub-checkboxes in the parent checkbox.
    </p>
  </div>
);

export const PaginationGuidelines = () => (
  <div className="task-list">
    <h1>Pagination Project Guidelines</h1>
    <p>
      Complete this project by implementing pagination. The key tasks include:
    </p>
    <ul>
      <li>
        Write logic to fetch a specified number of random users from the API.
      </li>
      <li>When the app loads, it should fetch the first set of users.</li>
      <li>
        Add a "Load More" button that, when clicked, fetches the same number of
        users from the API and concatenates them with the existing list.
      </li>
      <li>
        Set a limit on the number of pages, after which the "Load More" button
        will be disabled.
      </li>
      <li>
        Implement a loading state so that when data is being fetched, the button
        disappears and a "Loading..." statement is displayed.
      </li>
    </ul>
    <p>
      Ensure the pagination logic is smooth and provides a seamless user
      experience.
    </p>
  </div>
);
