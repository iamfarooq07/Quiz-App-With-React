import React from "react";
import Quizapp from "./components/Quizapp";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import { Route, Routes } from "react-router";

function App() {
  return (
    <div>
      <Routes>
        <Route index element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/quizapp" element={<Quizapp />} />
      </Routes>
    </div>
  );
}

export default App;
