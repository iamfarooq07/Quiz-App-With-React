import axios from "axios";
import { useEffect, useState } from "react";
import supabase from "../supabase/supabase";
import { useNavigate } from "react-router";

function Quizapp() {
  const URL = "http://localhost:3000/quiz";

  const [quizData, setQuizData] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [result, setResult] = useState(0);

  const navigate = useNavigate();

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.log(error.message);
    navigate("/");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(URL);
        setQuizData(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  if (index >= quizData.length && quizData.length > 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h1 className="text-3xl font-bold mb-4">Quiz Finished</h1>
          <p className="text-xl">
            Your Score: <span className="font-semibold">{result}</span> /{" "}
            {quizData.length}
          </p>
          <button
            onClick={() => {
              setIndex(0);
              setResult(0);
              setSelected("");
            }}
            className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg"
          >
            Restart Quiz
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = quizData[index];

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-xl">Loading...</h1>
      </div>
    );
  }

  const correctAnswer = currentQuestion.correctAnswer;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 text-white flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-semibold">Quiz App</h1>
          <button
            onClick={logout}
            className="px-4 py-1.5 bg-white text-indigo-600 rounded-md text-sm font-medium"
          >
            Logout
          </button>
        </div>

        <div className="p-6 space-y-5">
          <h2 className="text-lg font-semibold text-gray-800">
            {index + 1}. {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((item, i) => (
              <label
                key={i}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer
                  ${
                    selected === item
                      ? "bg-indigo-50 border-indigo-500"
                      : "hover:bg-indigo-50"
                  }`}
              >
                <input
                  type="radio"
                  name={`quiz-${index}`}
                  value={item}
                  checked={selected === item}
                  onChange={() => setSelected(item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <button
            disabled={!selected}
            className={`w-full py-2.5 rounded-lg text-white
              ${
                selected
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-indigo-600 cursor-not-allowed"
              }`}
            onClick={() => {
              if (selected === correctAnswer) {
                setResult((prev) => prev + 1);
              }
              setSelected("");
              setIndex((prev) => prev + 1);
            }}
          >
            Next Question
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quizapp;
