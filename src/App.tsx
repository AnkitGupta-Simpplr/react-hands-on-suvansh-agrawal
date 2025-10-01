import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { ErrorBoundaryApp } from "./components/ErrorBoundary/ErrorBoundaryApp";
import { FolderApp } from "./components/Folders/FolderApp";
import { FormApp } from "./components/Form/FormApp";
import {
  StateGuidelines,
  ValidationGuideline,
  LifeCycleGuideline,
  WeatherAppGuideline,
  ContextTodoGuideline,
  ErrorBoundaryGuideline,
  OptimizeGuideLines,
  FoldersGuidelines,
  TristateCheckBoxGuideLines,
  PaginationGuidelines,
} from "./components/Guidelines/GuidelinesList";
import { GuideWrapper } from "./components/Guidelines/Wrapper";
import { Header } from "./components/Header";
import { OptimizationApp } from "./components/OptimizeJoke/OptimizationApp";
import { PaginationApp } from "./components/Pagination/PaginationApp";
import { Routing } from "./components/Routing/Routing";
import { Sidebar } from "./components/Sidebar";
import { TodoContextApp } from "./components/TodoContext/TodoContextApp";
import { TodoApp } from "./components/Todos/TodoApp";
import { TriStateCheckbox } from "./components/TriCheckbox/CheckboxApp";
import { WeatherApp } from "./components/WeatherApi/WeatherApp";
import { CounterApp } from "./components/Counter/CounterApp";
import Home from "./Home";

import "./darkMode.css";
import { removeWatermark } from "./util";

export const App: React.FC = () => {
  useEffect(() => {
    setTimeout(removeWatermark, 1000);
  }, []);

  return (
    <Router>
      <div className="app-container">
        <Header />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/problem1"
                element={
                  <GuideWrapper
                    key={CounterApp.name}
                    Guidelines={<StateGuidelines />}
                  >
                    <CounterApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem2"
                element={
                  <GuideWrapper
                    key={FormApp.name}
                    Guidelines={<ValidationGuideline />}
                  >
                    <FormApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem3"
                element={
                  <GuideWrapper
                    key={TodoApp.name}
                    Guidelines={<LifeCycleGuideline />}
                  >
                    <TodoApp />
                  </GuideWrapper>
                }
              />
              <Route path="/problem4" element={<Routing />} />
              <Route
                path="/problem5"
                element={
                  <GuideWrapper
                    key={WeatherApp.name}
                    Guidelines={<WeatherAppGuideline />}
                  >
                    <WeatherApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem6"
                element={
                  <GuideWrapper
                    key={TodoContextApp.name}
                    Guidelines={<ContextTodoGuideline />}
                  >
                    <TodoContextApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem7"
                element={
                  <GuideWrapper
                    key={ErrorBoundaryApp.name}
                    Guidelines={<ErrorBoundaryGuideline />}
                  >
                    <ErrorBoundaryApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem8"
                element={
                  <GuideWrapper
                    key={OptimizationApp.name}
                    Guidelines={<OptimizeGuideLines />}
                  >
                    <OptimizationApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem9"
                element={
                  <GuideWrapper
                    key={FolderApp.name}
                    Guidelines={<FoldersGuidelines />}
                  >
                    <FolderApp />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem10"
                element={
                  <GuideWrapper
                    key={TriStateCheckbox.name}
                    Guidelines={<TristateCheckBoxGuideLines />}
                  >
                    <TriStateCheckbox />
                  </GuideWrapper>
                }
              />
              <Route
                path="/problem11"
                element={
                  <GuideWrapper
                    key={PaginationApp.name}
                    Guidelines={<PaginationGuidelines />}
                  >
                    <PaginationApp />
                  </GuideWrapper>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};
