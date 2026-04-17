export type AutomationPhase = {
  step: string;
  title: string;
  copy: string;
};

type AutomationPhasesProps = {
  phases: AutomationPhase[];
};

export function AutomationPhases({ phases }: AutomationPhasesProps) {
  return (
    <div className="automation-phase-list">
      {phases.map((phase) => (
        <article className="automation-phase-card" key={phase.step}>
          <div className="automation-phase-head">
            <span className="automation-phase-step">{phase.step}</span>
            <h3>{phase.title}</h3>
          </div>
          <p>{phase.copy}</p>
        </article>
      ))}
    </div>
  );
}
