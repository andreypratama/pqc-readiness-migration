type QuestionCardProps = {
  prompt: string;
  answer: string;
  state: string;
  guidance: string;
};

export function QuestionCard({ prompt, answer, state, guidance }: QuestionCardProps) {
  return (
    <article className="question-card">
      <div className="question-header">
        <h3>{prompt}</h3>
        <span className="pill">{state}</span>
      </div>
      <p>{answer}</p>
      <small>{guidance}</small>
    </article>
  );
}
