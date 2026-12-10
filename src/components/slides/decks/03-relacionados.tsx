import { MessageSquareText, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

const differences: { icon: LucideIcon; text: string }[] = [
  { icon: MessageSquareText, text: "Tarefas a partir de 30 comentários reais" },
  { icon: Sparkles, text: "IA também na coleta e na análise" },
  { icon: Smartphone, text: "Tarefas executadas na interface real" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 72,
  /** Espaço entre as duas colunas. */
  columnsGap: 56,
  /** Diâmetro do anel de 90%. */
  ringSize: 200,
  /** Espaço interno dos dois cartões. */
  cardPadding: "44px 48px",
};

export default function Relacionados({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Introdução">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Trabalhos relacionados</SlideTitle>

        <div className="grid flex-1 grid-cols-2 content-start" style={{ gap: LAYOUT.columnsGap }}>
          {/* Calvano et al. */}
          <div
            className="flex flex-col"
            style={{
              padding: LAYOUT.cardPadding,
              gap: 32,
              borderRadius: 32,
              background: "var(--slide-soft)",
            }}
          >
            <div className="flex flex-col" style={{ gap: 6 }}>
              <span className="slide-subtitle" style={{ fontWeight: 800 }}>
                Calvano et al. (IUI 2025)
              </span>
              <span className="slide-body" style={{ color: "#444" }}>
                LLMs geraram tarefas de avaliação a partir de capturas de tela
              </span>
            </div>
            <div className="flex items-center" style={{ gap: 32 }}>
              <Ring value={0.9} size={LAYOUT.ringSize} />
              <span className="slide-body" style={{ color: "#444" }}>
                das tarefas eram <b style={{ color: "var(--slide-fg)" }}>viáveis</b>
                <br />
                no melhor caso (GPT-4o)
              </span>
            </div>
            <div
              style={{
                padding: "24px 30px",
                borderRadius: 28,
                borderBottomLeftRadius: 8,
                background: "var(--slide-fg)",
                color: "var(--slide-bg)",
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1.25,
              }}
            >
              No nosso caso, a geração veio a partir de comentários
            </div>
          </div>

          {/* este trabalho */}
          <div
            className="flex flex-col"
            style={{
              padding: LAYOUT.cardPadding,
              gap: 40,
              borderRadius: 32,
              background: "var(--slide-red-soft)",
              border: "2px solid var(--slide-red)",
            }}
          >
            <span className="slide-subtitle" style={{ fontWeight: 800, color: "var(--slide-red)" }}>
              Este trabalho
            </span>
            {differences.map((d) => (
              <div key={d.text} className="flex items-center" style={{ gap: 24 }}>
                <span
                  className="flex shrink-0 items-center justify-center"
                  style={{
                    width: 84,
                    height: 84,
                    borderRadius: 999,
                    background: "var(--slide-red)",
                    color: "#fff",
                  }}
                >
                  <d.icon size={40} strokeWidth={2.2} />
                </span>
                <span className="slide-body" style={{ fontWeight: 600 }}>
                  {d.text}
                </span>
              </div>
            ))}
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
