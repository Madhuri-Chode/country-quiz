import { useEffect, useState } from "react";
import "./App.css";
import Question from "./Question";
import FinishScreen from "./FinishScreen";
import Loader from "./Loader";

function App() {
  const [quiz, setQuiz] = useState([]);
  const [score, setScore] = useState(0);
  const [isFInished, setIsFinished] = useState(false);
  useEffect(function () {
    async function fetchquiz() {
      const data = await fetch(
        `https://opentdb.com/api.php?amount=10&category=22&type=multiple`
      );
      const quiz = await data.json();

      setQuiz(quiz.results);
    }
    fetchquiz();
  }, []);

  function handleFinish(e) {
    e.preventDefault();
    console.log("clicked");
    setIsFinished((prev) => !prev);
  }

  return (
    <>
      <div className="header">
        <h1>Country Quiz</h1>
        <h1>🏆{score}</h1>
      </div>
      <div className="container">
        {isFInished ? (
          <FinishScreen score={score} />
        ) : (
          <Playquiz
            setIsFinished={setIsFinished}
            setScore={setScore}
            score={score}
            quiz={quiz}
          />
        )}
      </div>
      {isFInished == true ? (
        <div></div>
      ) : (
        <button className="finishButton" onClick={(e) => handleFinish(e)}>
          Finish
        </button>
      )}
    </>
  );
}

function Playquiz({ quiz, setScore }) {
  const [current, setCurrent] = useState(0);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [userAnswer, setUserAnswer] = useState({});

  useEffect(() => {
    //fisher yates algorithm for shuffling of options array
    const getShuffledArr = (arr) => {
      const newArr = arr.slice();
      for (let i = newArr.length - 1; i > 0; i--) {
        const rand = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[rand]] = [newArr[rand], newArr[i]];
      }

      return newArr;
    };

    setShuffledOptions(
      quiz.map((q) =>
        getShuffledArr([...q.incorrect_answers, q.correct_answer])
      )
    );
  }, [quiz]);

  if (!quiz || quiz.length == 0) {
    return <Loader />;
  }

  return (
    <>
      <>
        <div className="numbers">
          {quiz.map((el, index) => {
            return (
              <div key={index}>
                <button
                  onClick={() => setCurrent(index)}
                  className={
                    current === index ? "currentQuestion" : " questionNumbers"
                  }
                >
                  {index + 1}
                </button>
              </div>
            );
          })}
        </div>

        <Question
          options={shuffledOptions[current]}
          question={quiz[current]}
          setScore={setScore}
          userAnswer={userAnswer}
          setUserAnswer={setUserAnswer}
          current={current}
        />
      </>
    </>
  );
}

export default App;
