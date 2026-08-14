type LadderCardProps = {
  title: string;
  selfLevel: string;
  verifiedLevel: string;
  evidenceCount: string;
};

export function LadderCard({ title, selfLevel, verifiedLevel, evidenceCount }: LadderCardProps) {
  return (
    <article className="ladder-card">
      <div className="question-header">
        <h3>{title}</h3>
        <span className="pill">Self maturity</span>
      </div>
      <p>{selfLevel}</p>
      <small>{verifiedLevel}</small>
      <small>{evidenceCount}</small>
    </article>
  );
}
