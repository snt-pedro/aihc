import { Fragment } from "react";
import {
  ArrowRight,
  Image,
  MessageSquareText,
  Smartphone,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

type Step = { icon: LucideIcon; text: string };

const columns = ["Entrada", "Geração", "Conferência"];

const lanes: { who: string; sub: string; ours: boolean; steps: Step[] }[] = [
  {
    who: "Calvano et al.",
    sub: "IUI 2025",
    ours: false,
    steps: [
      { icon: Image, text: "Descrição do sistema e capturas de tela" },
      { icon: Sparkles, text: "ChatGPT, Mistral e Gemini geram até 5 tarefas" },
      { icon: UserCheck, text: "Comparação com as tarefas de especialistas" },
    ],
  },
  {
    who: "Este trabalho",
    sub: "Pinterest",
    ours: true,
    steps: [
      { icon: MessageSquareText, text: "30 comentários reais da Play Store" },
      { icon: Sparkles, text: "IA gera as tarefas e apoia também a coleta e a análise" },
      { icon: Smartphone, text: "Execução das tarefas na interface real" },
    ],
  },
];

// Notas dadas por um especialista em IHC a 30 tarefas do ChatGPT.
const scores = [
  { value: 4.7, label: "utilidade" },
  { value: 3.8, label: "precisão" },
  { value: 4.6, label: "completude" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 64,
  /** Espaço entre as raias e a coluna de resultados. */
  columnsGap: 64,
  /** Largura da coluna de resultados de Calvano et al. */
  resultsWidth: 500,
  /** Largura da coluna com o nome de cada raia. */
  laneLabelWidth: 210,
  /** Espaço interno dos cartões das raias. */
  stepPadding: "24px 24px",
  /** Diâmetro do anel de 90%. */
  ringSize: 170,
};

export default function Relacionados({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Trabalhos relacionados">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          LLMs já geram tarefas, <span style={{ color: "var(--slide-red)" }}>com supervisão</span>
        </SlideTitle>

        <div className="flex flex-1" style={{ gap: LAYOUT.columnsGap }}>
          {/* raias: Calvano et al. × este trabalho */}
          <div
            className="grid flex-1 content-start"
            style={{
              gridTemplateColumns: `${LAYOUT.laneLabelWidth}px 1fr 40px 1fr 40px 1fr`,
              columnGap: 12,
              rowGap: 24,
            }}
          >
            <span />
            {columns.map((c, i) => (
              <Fragment key={c}>
                <span
                  className="slide-kicker"
                  style={{ color: "var(--slide-muted)", fontSize: 20 }}
                >
                  {c}
                </span>
                {i < columns.length - 1 && <span />}
              </Fragment>
            ))}

            {lanes.map((lane) => (
              <Fragment key={lane.who}>
                <div className="flex flex-col justify-center" style={{ gap: 4 }}>
                  <span
                    className="slide-body"
                    style={{
                      fontWeight: 800,
                      color: lane.ours ? "var(--slide-red)" : "var(--slide-fg)",
                    }}
                  >
                    {lane.who}
                  </span>
                  <span className="slide-caption" style={{ color: "var(--slide-muted)" }}>
                    {lane.sub}
                  </span>
                </div>
                {lane.steps.map((s, i) => (
                  <Fragment key={s.text}>
                    <div
                      className="flex flex-col"
                      style={{
                        padding: LAYOUT.stepPadding,
                        gap: 14,
                        borderRadius: 28,
                        background: lane.ours ? "var(--slide-red-soft)" : "var(--slide-soft)",
                        border: lane.ours ? "2px solid var(--slide-red)" : "2px solid transparent",
                        minHeight: 200,
                      }}
                    >
                      <s.icon
                        size={40}
                        strokeWidth={2}
                        color={lane.ours ? "var(--slide-red)" : "var(--slide-fg)"}
                      />
                      <span className="slide-caption" style={{ fontWeight: 600 }}>
                        {s.text}
                      </span>
                    </div>
                    {i < lane.steps.length - 1 && (
                      <ArrowRight
                        className="self-center"
                        size={32}
                        color="var(--slide-muted)"
                        strokeWidth={2.4}
                      />
                    )}
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </div>

          {/* o que Calvano et al. encontraram */}
          <div className="flex flex-col" style={{ width: LAYOUT.resultsWidth, gap: 24 }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)", fontSize: 20 }}>
              O que eles acharam
            </span>
            <div className="flex items-center" style={{ gap: 28 }}>
              <Ring value={0.9} size={LAYOUT.ringSize} />
              <span className="slide-caption" style={{ color: "#444" }}>
                das tarefas eram <b style={{ color: "var(--slide-fg)" }}>viáveis</b> no melhor caso
                (GPT-4o)
              </span>
            </div>
            <div className="grid grid-cols-3" style={{ gap: 12 }}>
              {scores.map((s) => (
                <div
                  key={s.label}
                  className="slide-pin flex flex-col"
                  style={{ padding: "18px 20px", gap: 2, borderRadius: 24 }}
                >
                  <span
                    className="slide-display slide-num"
                    style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.05 }}
                  >
                    {s.value.toFixed(1).replace(".", ",")}
                  </span>
                  <span className="slide-caption" style={{ fontSize: 20, color: "#444" }}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="flex flex-col"
              style={{
                padding: "26px 30px",
                gap: 10,
                borderRadius: 28,
                borderBottomLeftRadius: 8,
                background: "var(--slide-fg)",
                color: "var(--slide-bg)",
              }}
            >
              <span style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.25 }}>
                “Não seriam usadas sem alterações.”
              </span>
              <span style={{ fontSize: 20, lineHeight: 1.35, opacity: 0.75 }}>
                Útil no brainstorming, mas exige supervisão humana.
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

/** Anel de progresso com o valor no centro. */
function Ring({ value, size }: { value: number; size: number }) {
  const stroke = 18;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--slide-line)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--slide-red)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c * value} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span
        className="slide-display slide-num absolute inset-0 flex items-center justify-center"
        style={{ fontSize: 52, fontWeight: 800 }}
      >
        {Math.round(value * 100)}%
      </span>
    </div>
  );
}
