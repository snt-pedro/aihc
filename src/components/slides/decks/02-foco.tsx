import { Fragment } from "react";
import { ArrowRight, ClipboardList, Smartphone, Tags } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

const stages = [
  { name: "Planejamento", icon: ClipboardList, ai: "Montou o roteiro de tarefas" },
  { name: "Coleta", icon: Smartphone, ai: "Apoiou a execução e o registro" },
  { name: "Análise", icon: Tags, ai: "Sugeriu heurística e severidade" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Deslocamento vertical das etapas: negativo = sobe, positivo = desce. */
  stagesOffsetY: -30,
  /** Espaço interno dos cartões das etapas. */
  stagePadding: "44px 40px 48px",
  /** Diâmetro do círculo do ícone das etapas. */
  stageIconSize: 104,
};

export default function Foco({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Introdução">
      <SlideTitle>Objetivo</SlideTitle>

      {/* as três etapas com IA */}
      <div
        className="flex flex-1 items-center"
        style={{ gap: 20, transform: `translateY(${LAYOUT.stagesOffsetY}px)` }}
      >
        {stages.map((s, i) => (
          <Fragment key={s.name}>
            <div
              className="slide-pin flex flex-1 flex-col"
              style={{ padding: LAYOUT.stagePadding, gap: 24 }}
            >
              <span
                className="flex items-center justify-center"
                style={{
                  width: LAYOUT.stageIconSize,
                  height: LAYOUT.stageIconSize,
                  borderRadius: 999,
                  background: "var(--slide-red)",
                  color: "#fff",
                }}
              >
                <s.icon size={LAYOUT.stageIconSize * 0.48} strokeWidth={2.2} />
              </span>
              <span className="slide-subtitle" style={{ fontWeight: 800 }}>
                {i + 1}. {s.name}
              </span>
              <span className="slide-body" style={{ color: "#444" }}>
                {s.ai}
              </span>
            </div>
            {i < stages.length - 1 && (
              <ArrowRight
                className="self-center shrink-0"
                size={40}
                color="var(--slide-muted)"
                strokeWidth={2.4}
              />
            )}
          </Fragment>
        ))}
      </div>
    </SlideLayout>
  );
}
