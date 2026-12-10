import { Fragment } from "react";
import { ArrowRight, Check, ClipboardList, Smartphone, Tags, UserRound, X } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

const stages = [
  { name: "Planejamento", icon: ClipboardList, ai: "Montou o roteiro de tarefas" },
  { name: "Coleta", icon: Smartphone, ai: "Apoiou a execução e o registro" },
  { name: "Análise", icon: Tags, ai: "Sugeriu heurística e severidade" },
];

const lenses = [
  { icon: Check, text: "O que a IA fez bem", red: false },
  { icon: X, text: "Onde errou ou simplificou", red: true },
  { icon: UserRound, text: "O que só a equipe resolveu", red: false },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância do título às etapas. */
  stagesTop: 88,
  /** Espaço interno dos cartões das etapas. */
  stagePadding: "44px 40px 48px",
  /** Diâmetro do círculo do ícone das etapas. */
  stageIconSize: 104,
  /** Distância das etapas às três perguntas. */
  lensesTop: 72,
};

export default function Foco({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Introdução">
      <SlideTitle>Objetivo</SlideTitle>

      {/* as três etapas com IA */}
      <div className="flex items-stretch" style={{ gap: 20, marginTop: LAYOUT.stagesTop }}>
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

      {/* as três perguntas feitas a cada etapa */}
      <div className="flex items-center" style={{ gap: 20, marginTop: LAYOUT.lensesTop }}>
        <span className="slide-kicker" style={{ color: "var(--slide-muted)", marginRight: 8 }}>
          Em cada etapa
        </span>
        {lenses.map((l) => (
          <span
            key={l.text}
            className="slide-chip inline-flex items-center"
            style={{ gap: 12, fontSize: 28, background: "#fff" }}
          >
            <l.icon
              size={30}
              strokeWidth={3}
              color={l.red ? "var(--slide-red)" : "var(--slide-fg)"}
            />
            {l.text}
          </span>
        ))}
      </div>
    </SlideLayout>
  );
}
