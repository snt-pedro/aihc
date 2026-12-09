import { Bot, Eye, Users, Scale } from "lucide-react";
import { SlideLayout, type SlideProps } from "../SlideLayout";

const people = ["Julio", "Jardel", "Avelino", "Pedro"];

const next = [
  { icon: Users, text: "Repetir com usuários de fora da equipe" },
  { icon: Scale, text: "Comparar roteiros feitos com e sem IA" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Tamanho da frase principal. */
  statementSize: 76,
  /** Largura máxima da frase principal. */
  statementWidth: 1500,
  /** Diâmetro dos avatares. */
  avatarSize: 120,
  /** Espaço entre a frase e os avatares. */
  blockGap: 64,
};

export default function Conclusao({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Conclusão">
      <div className="flex flex-1 flex-col justify-center" style={{ gap: LAYOUT.blockGap }}>
        <h2
          className="slide-display m-0"
          style={{
            fontSize: LAYOUT.statementSize,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: LAYOUT.statementWidth,
          }}
        >
          A IA funcionou melhor como{" "}
          <span style={{ color: "var(--slide-red)" }}>mais um avaliador</span>, revisado por
          pessoas, do que como fonte confiável por si só.
        </h2>

        <div className="flex items-end justify-between">
          {/* quatro pessoas + a IA na mesma fila */}
          <div className="flex items-end" style={{ gap: 28 }}>
            {people.map((p) => (
              <div key={p} className="flex flex-col items-center" style={{ gap: 10 }}>
                <span
                  className="flex items-center justify-center"
                  style={{
                    width: LAYOUT.avatarSize,
                    height: LAYOUT.avatarSize,
                    borderRadius: 999,
                    background: "var(--slide-fg)",
                    color: "var(--slide-bg)",
                    fontSize: LAYOUT.avatarSize * 0.4,
                    fontWeight: 800,
                  }}
                >
                  {p.slice(0, 2)}
                </span>
                <span className="slide-caption" style={{ fontWeight: 600 }}>
                  {p}
                </span>
              </div>
            ))}
            <span
              className="slide-display"
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: "var(--slide-muted)",
                paddingBottom: 70,
              }}
            >
              +
            </span>
            <div className="flex flex-col items-center" style={{ gap: 10 }}>
              <span
                className="relative flex items-center justify-center"
                style={{
                  width: LAYOUT.avatarSize,
                  height: LAYOUT.avatarSize,
                  borderRadius: 999,
                  background: "var(--slide-red)",
                  color: "#fff",
                  outline: "4px dashed var(--slide-red)",
                  outlineOffset: 8,
                }}
              >
                <Bot size={LAYOUT.avatarSize * 0.5} strokeWidth={1.8} />
                <span
                  className="absolute flex items-center justify-center"
                  style={{
                    right: -14,
                    bottom: -6,
                    width: 50,
                    height: 50,
                    borderRadius: 999,
                    background: "var(--slide-fg)",
                    border: "4px solid var(--slide-bg)",
                  }}
                >
                  <Eye size={24} color="#fff" />
                </span>
              </span>
              <span
                className="slide-caption"
                style={{ fontWeight: 700, color: "var(--slide-red)" }}
              >
                IA, sob revisão
              </span>
            </div>
          </div>

          {/* trabalhos futuros */}
          <div className="flex flex-col" style={{ gap: 14 }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)", fontSize: 20 }}>
              Trabalhos futuros
            </span>
            {next.map((n) => (
              <span
                key={n.text}
                className="slide-chip inline-flex items-center"
                style={{ gap: 14, fontSize: 24, background: "#fff" }}
              >
                <n.icon size={28} strokeWidth={2.2} color="var(--slide-red)" />
                {n.text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
