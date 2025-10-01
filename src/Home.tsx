import React from "react";
import "./Home.css";

const Home: React.FC = () => {
  return (
    <div className="guidelines-container">
      <h2>React Hands-On Round Guidelines</h2>

      <p>
        Welcome to the hands-on coding round! In this round, you will work on
        several small projects designed to test your ability to understand and
        apply React fundamentals. Below are the detailed guidelines to help you
        navigate and complete the tasks effectively:
      </p>

      <ul className="guidelines-list">
        <li>
          <strong>Objective:</strong>
          <ul>
            <li>
              The main goal of this round is to assess your practical knowledge
              of React by completing a series of small projects.
            </li>
            <li>
              Each project is designed to focus on specific React concepts,
              ensuring a comprehensive evaluation of your skills.
            </li>
          </ul>
        </li>

        <li>
          <strong>TypeScript Usage:</strong>
          <ul>
            <li>
              All the projects are built using TypeScript, and it's highly
              recommended to use TypeScript as you complete each task.
            </li>
            <li>
              Using TypeScript will allow you to demonstrate your ability to
              work with typed JavaScript, which is a valuable skill in modern
              React development.
            </li>
            <li>
              However, TypeScript is not mandatory. If you're more comfortable
              using JavaScript, you can complete the projects without
              TypeScript.
            </li>
          </ul>
        </li>

        <li>
          <strong>Navigating the Tasks:</strong>
          <ul>
            <li>
              The tasks are organized into different tabs in the sidebar. Each
              tab corresponds to a different project.
            </li>
            <li>
              To begin, click on any task tab in the sidebar. This will display
              the project’s instructions on the main screen.
            </li>
            <li>
              <strong>Instructions:</strong>
              <ul>
                <li>
                  When you open a task, you will first see detailed instructions
                  outlining the specific requirements and expectations for that
                  project.
                </li>
                <li>
                  These instructions will guide you on what needs to be
                  implemented and any particular aspects of React that you
                  should focus on.
                </li>
                <li>
                  It is important to read these instructions carefully to ensure
                  you understand the objectives before starting.
                </li>
              </ul>
            </li>
          </ul>
        </li>

        <li>
          <strong>Starting the Project:</strong>
          <ul>
            <li>
              Once you have read and understood the instructions, you can press
              the "Start" button to begin working on the project.
            </li>
            <li>
              Clicking "Start" will load the project setup, and you can begin
              coding directly within the provided environment.
            </li>
            <li>
              Make sure to regularly test your work as you progress to ensure
              that you meet the project requirements.
            </li>
          </ul>
        </li>

        <li>
          <strong>Completion:</strong>
          <ul>
            <li>
              After completing each project, review your code to ensure it meets
              the requirements outlined in the instructions.
            </li>
            <li>
              Remember that the quality of your code, adherence to best
              practices, and understanding of React fundamentals will be key
              factors in your evaluation.
            </li>
          </ul>
        </li>

        <li>
          <strong>Final Tips:</strong>
          <ul>
            <li>
              Take your time to fully understand each project before starting.
            </li>
            <li>
              Use this opportunity to showcase not only your coding skills but
              also your ability to think critically and solve problems
              effectively.
            </li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Home;
