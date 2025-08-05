import "./finishScreen.css";

function FinishScreen({ score }) {
  return (
    <div className="finishScreen">
      <h1>Congrats! You completed the quiz</h1>
      <h2>You answered {score}/10 correctly</h2>
      <button onClick={() => window.location.reload()}>Play Again</button>
    </div>
  );
}
export default FinishScreen;
