export default function Progress({
  ind,
  numQuestion,
  points,
  maxPoints,
  answer,
}) {
  return (
    <header className="progress">
      <progress max={numQuestion} value={ind + Number(answer)}></progress>
      <p>
        Question <strong>{ind + 1}</strong> / {numQuestion}
      </p>
      <p>
        <strong>{points}</strong> / {maxPoints}
      </p>
    </header>
  );
}
