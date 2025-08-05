import "./Question.css";
function Question({
  setUserAnswer,
  current,
  question,

  options,
  userAnswer,
  setScore,
}) {
  //handle submit
  function handleSubmit(event, el, question) {
    event.preventDefault();

    if (question.correct_answer == el) {
      setScore((score) => score + 1);
    }
    setUserAnswer((prev) => ({
      ...prev,
      [current]: el,
    }));
  }

  return (
    <div className="questionScreen">
      <h1 className="question">{question.question}</h1>
      <div className="options">
        {options?.map((el) => (
          <button
            key={el}
            className={userAnswer[current] == el ? "answered" : "unanswered"}
            disabled={userAnswer[current] ? true : false}
            onClick={(event) => handleSubmit(event, el, question)}
          >
            {userAnswer[current]
              ? el === question.correct_answer
                ? `${el} ✅`
                : el === userAnswer[current]
                ? `${el}👎`
                : `${el}`
              : `${el}`}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Question;
