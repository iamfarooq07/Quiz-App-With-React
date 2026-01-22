import React from "react";
import Quizapp from "./components/Quizapp";
import Login from "./auth/Login";
import Signup from "./auth/Signup";

function App() {
  return (
    <div>
      <Quizapp />
      <Login />
      <Signup />
    </div>
  );
}

export default App;
