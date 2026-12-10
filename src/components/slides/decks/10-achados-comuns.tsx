import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { achadosPorTodos, heuristicas, problemasPorAlcance, type Avaliador } from "@/lib/dados";

const avaliadores: Avaliador[] = ["Jardel", "Julio", "Avelino", "Pedro"];

// Total de rupturas por heurística, da mais para a menos citada.
const ranking = heuristicas
  .map((h) => ({ ...h, total: Object.values(h.porAvaliador).reduce((a, b) => a + b, 0) }))
  .sort((a, b) => b.total - a.total || Number(a.id.slice(1)) - Number(b.id.slice(1)));
const maxTotal = ranking[0].total;
const totalRupturas = ranking.reduce((a, h) => a + h.total, 0);

const reach = [
  { n: problemasPorAlcance.todos, label: "pelos quatro", color: "var(--slide-red)" },
  { n: problemasPorAlcance.doisOuTres, label: "por 2 ou 3", color: "var(--slide-fg)" },
  { n: problemasPorAlcance.umSo, label: "por um só", color: "var(--slide-line)" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 52,
  /** Espaço entre a coluna dos achados e a das heurísticas. */
  columnsGap: 80,
  /** Lado de cada quadradinho dos 27 problemas. */
  square: 24,
  /** Largura da coluna do nome da heurística no gráfico. */
  labelColumn: 490,
  /** Altura de cada linha do gráfico. */
  barRow: 48,
  /** Espessura das barras. */
  barHeight: 20,
};

export default function AchadosComuns({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Discussão">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Achados em comum</SlideTitle>

        <div className="flex flex-1 items-start" style={{ gap: LAYOUT.columnsGap }}>
          <div className="flex flex-col" style={{ gap: 56 }}>
            {/* os 27 problemas, por alcance */}
            <div className="flex flex-col" style={{ gap: 16 }}>
              <span className="slide-kicker" style={{ fontSize: 20, color: "var(--slide-muted)" }}>
                27 problemas distintos, achados…
              </span>
              <div className="flex items-start" style={{ gap: 18 }}>
                {reach.map((r) => (
                  <div key={r.label} className="flex flex-col" style={{ gap: 10 }}>
                    <div className="flex" style={{ gap: 5 }}>
                      {Array.from({ length: r.n }, (_, i) => (
                        <span
                          key={i}
                          style={{
                            width: LAYOUT.square,
                            height: LAYOUT.square,
                            borderRadius: 5,
                            background: r.color,
                          }}
                        />
                      ))}
                    </div>
                    <span className="slide-caption" style={{ fontSize: 22 }}>
                      <b className="slide-num">{r.n}</b> {r.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* os 4 achados por todos e a heurística de cada um */}
            <div className="flex flex-col" style={{ gap: 6 }}>
              <div
                className="grid items-center"
                style={{ gridTemplateColumns: "1fr repeat(4, 84px) 48px", columnGap: 10 }}
              >
                <span
                  className="slide-kicker"
                  style={{ fontSize: 20, color: "var(--slide-muted)", paddingBottom: 10 }}
                >
                  Achados pelos quatro
                </span>
                {avaliadores.map((a) => (
                  <span
                    key={a}
                    className="slide-caption text-center"
                    style={{ fontSize: 20, fontWeight: 700, paddingBottom: 10 }}
                  >
                    {a}
                  </span>
                ))}
                <span />

                {achadosPorTodos.map((p) => {
                  const same = new Set(Object.values(p.h)).size === 1;
                  return (
                    <Row key={p.tarefa} tarefa={p.tarefa} nome={p.nome} same={same}>
                      {avaliadores.map((a) => (
                        <span
                          key={a}
                          className="slide-chip slide-num justify-self-center"
                          style={{
                            fontSize: 22,
                            padding: "8px 14px",
                            background: same ? "var(--slide-red)" : "#fff",
                            color: same ? "#fff" : "var(--slide-fg)",
                            borderTop: "none",
                          }}
                        >
                          {p.h[a]}
                        </span>
                      ))}
                    </Row>
                  );
                })}
              </div>
              <span className="slide-caption" style={{ color: "#444", marginTop: 10 }}>
                Só a T5 recebeu a mesma heurística dos quatro
              </span>
            </div>
          </div>

          {/* heurísticas mais citadas */}
          <div className="flex flex-1 flex-col" style={{ gap: 16 }}>
            <span className="slide-kicker" style={{ fontSize: 20, color: "var(--slide-muted)" }}>
              Heurística principal das {totalRupturas} rupturas
            </span>
            <div className="flex flex-col">
              {ranking.map((h, i) => (
                <div
                  key={h.id}
                  className="grid items-center"
                  style={{
                    gridTemplateColumns: `${LAYOUT.labelColumn}px 1fr`,
                    height: LAYOUT.barRow,
                  }}
                  title={`${h.id}: ${h.total} rupturas`}
                >
                  <span className="slide-caption" style={{ fontSize: 22 }}>
                    <b className="slide-num">{h.id}</b>{" "}
                    <span style={{ color: h.total ? "#444" : "var(--slide-muted)" }}>{h.nome}</span>
                  </span>
                  <div className="flex items-center" style={{ gap: 12 }}>
                    {h.total > 0 && (
                      <span
                        style={{
                          height: LAYOUT.barHeight,
                          width: `${(h.total / maxTotal) * 82}%`,
                          borderRadius: "0 4px 4px 0",
                          background: i < 3 ? "var(--slide-red)" : "var(--slide-muted)",
                        }}
                      />
                    )}
                    <span
                      className="slide-caption slide-num"
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: h.total ? "var(--slide-fg)" : "var(--slide-muted)",
                      }}
                    >
                      {h.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

const line = "2px solid var(--slide-line)";

function Row({
  tarefa,
  nome,
  same,
  children,
}: {
  tarefa: string;
  nome: string;
  same: boolean;
  children: ReactNode;
}) {
  return (
    <>
      <div
        className="flex items-center self-stretch"
        style={{ gap: 14, padding: "16px 0", borderTop: line }}
      >
        <span className="slide-chip slide-chip-red" style={{ fontSize: 19, padding: "6px 12px" }}>
          {tarefa}
        </span>
        <span className="slide-caption" style={{ fontSize: 23, fontWeight: 600 }}>
          {nome}
        </span>
      </div>
      {Array.isArray(children)
        ? children.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-center self-stretch"
              style={{ borderTop: line }}
            >
              {c}
            </div>
          ))
        : children}
      <div className="flex items-center justify-center self-stretch" style={{ borderTop: line }}>
        {same && <Check size={30} strokeWidth={3} color="var(--slide-red)" />}
      </div>
    </>
  );
}
