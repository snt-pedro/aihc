import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { concordanciaPares, fmt, problemasPorAvaliador, type Avaliador } from "@/lib/dados";

// Posição de cada avaliador no grafo (viewBox 760×600). Como na Figura 1, a distância é aproximada:
// quanto mais perto, maior a concordância.
const NODES: Record<Avaliador, { x: number; y: number; labelBelow: boolean }> = {
  Jardel: { x: 620, y: 92, labelBelow: false },
  Pedro: { x: 150, y: 230, labelBelow: false },
  Julio: { x: 290, y: 470, labelBelow: true },
  Avelino: { x: 560, y: 470, labelBelow: true },
};

const metrics = [
  { name: "Detecção", how: "concordância entre pares · 27 problemas", value: 0.37 },
  { name: "Heurística", how: "α de Krippendorff · 10 achados por 2 ou mais", value: 0.27 },
  { name: "Severidade", how: "α de Krippendorff · os mesmos 10", value: 0.37 },
  { name: "Os 4 juntos", how: "κ de Fleiss · 4 achados pelos 4", value: 0.28 },
];

// Exemplo: anúncios indistinguíveis, achados pelos quatro (heurística principal de cada um).
const adsExample: { who: Avaliador; h: string }[] = [
  { who: "Jardel", h: "H5" },
  { who: "Julio", h: "H5" },
  { who: "Avelino", h: "H4" },
  { who: "Pedro", h: "H1" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 24,
  /** Largura do grafo. */
  graphWidth: 780,
  /** Espaço entre o grafo e a coluna da direita. */
  columnsGap: 64,
  /** Largura da trilha das barras (0 a 1). */
  barWidth: 560,
  /** Espessura da ligação: mínima + valor × fator. */
  edgeMin: 3,
  edgeScale: 28,
};

export default function Concordancia({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Discussão crítica">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          Cada avaliador viu <span style={{ color: "var(--slide-red)" }}>um Pinterest</span>
        </SlideTitle>

        <div className="flex flex-1 items-center" style={{ gap: LAYOUT.columnsGap }}>
          {/* grafo de concordância */}
          <figure className="m-0 flex flex-col" style={{ width: LAYOUT.graphWidth, gap: 4 }}>
            <svg
              viewBox="0 0 760 600"
              style={{ width: "100%" }}
              role="img"
              aria-label="Concordância na detecção entre os pares de avaliadores"
            >
              {concordanciaPares.map((p) => {
                const a = NODES[p.a];
                const b = NODES[p.b];
                return (
                  <line
                    key={`${p.a}-${p.b}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--slide-red)"
                    strokeOpacity={0.25 + p.valor}
                    strokeWidth={LAYOUT.edgeMin + p.valor * LAYOUT.edgeScale}
                    strokeLinecap="round"
                  >
                    <title>{`${p.a} × ${p.b}: ${fmt(p.valor)}`}</title>
                  </line>
                );
              })}
              {concordanciaPares.map((p) => {
                const a = NODES[p.a];
                const b = NODES[p.b];
                const top = p.valor === Math.max(...concordanciaPares.map((q) => q.valor));
                return (
                  <g
                    key={`l-${p.a}-${p.b}`}
                    transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2})`}
                  >
                    <rect
                      x={-40}
                      y={-21}
                      width={80}
                      height={42}
                      rx={21}
                      fill={top ? "var(--slide-fg)" : "#fff"}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={24}
                      fontWeight={700}
                      fill={top ? "#fff" : "var(--slide-fg)"}
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {fmt(p.valor)}
                    </text>
                  </g>
                );
              })}
              {(Object.keys(NODES) as Avaliador[]).map((name) => {
                const n = NODES[name];
                const count = problemasPorAvaliador[name];
                const r = 30 * Math.sqrt(count / 10);
                const ly = n.labelBelow ? n.y + r + 34 : n.y - r - 44;
                return (
                  <g key={name}>
                    <circle cx={n.x} cy={n.y} r={r + 5} fill="var(--slide-bg)" />
                    <circle cx={n.x} cy={n.y} r={r} fill="var(--slide-fg)" />
                    <text
                      x={n.x}
                      y={n.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={22}
                      fontWeight={800}
                      fill="#fff"
                    >
                      {count}
                    </text>
                    <text
                      x={n.x}
                      y={ly}
                      textAnchor="middle"
                      fontSize={28}
                      fontWeight={800}
                      fill="var(--slide-fg)"
                    >
                      {name}
                    </text>
                    <text
                      x={n.x}
                      y={ly + 28}
                      textAnchor="middle"
                      fontSize={20}
                      fill="var(--slide-muted)"
                    >
                      {count} problemas
                    </text>
                  </g>
                );
              })}
            </svg>
            <figcaption
              className="slide-caption"
              style={{ fontSize: 20, color: "var(--slide-muted)" }}
            >
              Ligação = problemas em comum ÷ problemas da união do par. Média:{" "}
              <b style={{ color: "var(--slide-fg)" }}>0,37</b>.
            </figcaption>
          </figure>

          {/* métricas e exemplo */}
          <div className="flex flex-1 flex-col" style={{ gap: 30 }}>
            <div className="flex flex-col" style={{ gap: 22 }}>
              <div className="flex justify-between" style={{ width: LAYOUT.barWidth + 260 }}>
                <span
                  className="slide-kicker"
                  style={{ color: "var(--slide-muted)", fontSize: 20 }}
                >
                  Concordância
                </span>
              </div>
              {metrics.map((m) => (
                <div key={m.name} className="flex flex-col" style={{ gap: 8 }}>
                  <div
                    className="flex items-baseline justify-between"
                    style={{ width: LAYOUT.barWidth + 110 }}
                  >
                    <span className="slide-body" style={{ fontWeight: 700, fontSize: 28 }}>
                      {m.name}
                    </span>
                    <span
                      className="slide-caption"
                      style={{ fontSize: 19, color: "var(--slide-muted)" }}
                    >
                      {m.how}
                    </span>
                  </div>
                  <div className="flex items-center" style={{ gap: 18 }}>
                    <div
                      className="relative"
                      style={{
                        width: LAYOUT.barWidth,
                        height: 20,
                        borderRadius: 4,
                        background: "var(--slide-line)",
                      }}
                    >
                      <span
                        className="absolute left-0 top-0 h-full"
                        style={{
                          width: `${m.value * 100}%`,
                          borderRadius: "0 4px 4px 0",
                          background: "var(--slide-red)",
                        }}
                      />
                    </div>
                    <span className="slide-body slide-num" style={{ fontWeight: 800, width: 90 }}>
                      {fmt(m.value)}
                    </span>
                  </div>
                </div>
              ))}
              <div
                className="flex justify-between"
                style={{ width: LAYOUT.barWidth, marginTop: -10 }}
              >
                <span style={{ fontSize: 18, color: "var(--slide-muted)" }}>0</span>
                <span style={{ fontSize: 18, color: "var(--slide-muted)" }}>
                  1 = concordância total
                </span>
              </div>
            </div>

            <div
              className="slide-pin flex flex-col"
              style={{ padding: "22px 28px", gap: 14, borderRadius: 28 }}
            >
              <span className="slide-caption" style={{ fontSize: 22 }}>
                <b>Anúncios indistinguíveis:</b> achados pelos 4, classificados de 3 jeitos
              </span>
              <div className="flex" style={{ gap: 10 }}>
                {adsExample.map((e) => (
                  <span
                    key={e.who}
                    className="slide-chip inline-flex items-baseline"
                    style={{ gap: 10, fontSize: 20, padding: "10px 16px", background: "#fff" }}
                  >
                    {e.who}
                    <b style={{ color: "var(--slide-red)" }}>{e.h}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
