import type { CSSProperties } from "react";

export type ProcessStep = {
  index: string;
  title: string;
  summary: string;
  detail: string;
  cadence: string;
};

type ProcessStackProps = {
  steps: ProcessStep[];
};

export function ProcessStack({ steps }: ProcessStackProps) {
  return (
    <div className="process-stack">
      {steps.map((step, index) => (
        <article
          className="process-card"
          key={step.index}
          style={
            {
              "--stack-top": `${112 + index * 26}px`,
              zIndex: steps.length - index,
            } as CSSProperties
          }
        >
          <span className="process-card-index">{step.index}</span>
          <div className="process-card-copy">
            <div className="process-card-head">
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </div>
            <div className="process-card-foot">
              <span className="process-card-cadence">{step.cadence}</span>
              <span>{step.detail}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
