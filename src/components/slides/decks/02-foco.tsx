import { Fragment } from "react";
import { ArrowRight, Check, ClipboardList, Smartphone, Tags, UserRound, X } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

const stages = [
  {
    name: "Planejamento",
    icon: ClipboardList,
    ai: "Classificou 30 comentários negativos da Play Store e montou o roteiro de 6 tarefas",
  },
  {
    name: "Coleta",
    icon: Smartphone,
    ai: "Cada avaliador usou como quis; um deles delegou a execução a um agente",
  },
  {
    name: "Análise",
    icon: Tags,
    ai: "Apoiou a classificação por heurística e severidade de Nielsen",
  },
];

const lenses = [
  { icon: Check, text: "O que a IA fez bem", red: false },
  { icon: X, text: "Onde errou ou simplificou", red: true },
  { icon: UserRound, text: "O que só a equipe resolveu", red: false },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Espaço entre título e subtítulo. */
  titleGap: 24,
  /** Distância do subtítulo às etapas. */
  stagesTop: 64,
  /** Espaço interno dos cartões das etapas. */
  stagePadding: "40px 40px 44px",
  /** Diâmetro do círculo do ícone das etapas. */
  stageIconSize: 96,
  /** Distância das etapas às três perguntas. */
  lensesTop: 56,
};

export default function Foco({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Introdução">
      <div className="flex flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          O foco é o <span style={{ color: "var(--slide-red)" }}>processo</span>, não o Pinterest
        </SlideTitle>
        <span className="slide-body-lg" style={{ color: "#444" }}>
          Avaliar dá trabalho{" "}
          <span style={{ color: "var(--slide-muted)" }}>(Barbosa &amp; Silva, 2011)</span>, e a IA
          pode soar certa sem estar{" "}
          <span style={{ color: "var(--slide-muted)" }}>(Ji et al., 2023)</span>.
        </span>
      </div>

      {/* as três etapas com IA */}
      <div className="flex items-stretch" style={{ gap: 20, marginTop: LAYOUT.stagesTop }}>
        {stages.map((s, i) => (
          <Fragment key={s.name}>
            <div
              className="slide-pin flex flex-1 flex-col"
              style={{ padding: LAYOUT.stagePadding, gap: 22 }}
            >
              <div className="flex items-center justify-between">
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
                <span
                  className="slide-display slide-num"
                  style={{
                    fontSize: 88,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: "var(--slide-line)",
                  }}
                >
                  {i + 1}
                </span>
              </div>
              <span className="slide-subtitle" style={{ fontWeight: 800 }}>
                {s.name}
              </span>
              <span className="slide-body" style={{ color: "#444" }}>
                <span style={{ fontWeight: 700, color: "var(--slide-fg)" }}>IA: </span>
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
            style={{ gap: 12, fontSize: 26, background: "#fff" }}
          >
            <l.icon
              size={28}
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
