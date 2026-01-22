import axios from "axios";
import { useEffect, useState } from "react";
import supabase from "../supabase/supabase";
import { useNavigate } from "react-router";

function Quizapp() {
  const URL = "http://localhost:3000/quiz";
  const [quizData, setQuizData] = useState([]);
  const [selected, setSelected] = useState("");

  const navigate = useNavigate();

  const logout = async (e) => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(error.message);
    }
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

  const [index, setIndex] = useState(0);

  const currentQuestion = quizData[index];
  //   console.log(currentQuestion);

  if (index >= quizData.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Quiz Finished</h1>
      </div>
    );
  }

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
          {/* Question */}
          <h2 className="text-lg font-semibold text-gray-800">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((item, i) => (
              <label
                key={i}
                className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-indigo-50"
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

          {/* Next Button */}

          <button
            className="w-full py-2.5 bg-indigo-600 text-white rounded-lg"
            onClick={() => {
              setIndex(index + 1);
              setSelected("");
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
