import { Fragment } from "react";
import { Bot, Info, Monitor, Smartphone } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { execucao, fmt, tarefas } from "@/lib/dados";

const platformIcon = { android: Smartphone, web: Monitor, agente: Bot };

const maxTotal = Math.max(...execucao.map((e) => e.total));

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e a matriz. */
  titleGap: 48,
  /** Largura da coluna com o avaliador e a plataforma. */
  whoColumn: 380,
  /** Largura da coluna do total (barra + número). */
  totalColumn: 280,
  /** Largura da coluna da severidade média. */
  sevColumn: 140,
  /** Altura das linhas dos avaliadores. */
  rowHeight: 116,
  /** Diâmetro de cada ponto (uma ruptura). */
  dot: 20,
  /** Pontos por linha dentro de uma célula. */
  dotsPerLine: 3,
};

export default function Execucao({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Estudo de caso">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <div className="flex flex-col" style={{ gap: 14 }}>
          <SlideTitle>Execução do teste</SlideTitle>
          <span className="slide-caption flex items-center" style={{ color: "#444", gap: 12 }}>
            Cada avaliador fez as 6 tarefas sozinho, no lugar da persona. Cada
            <span
              style={{
                display: "inline-block",
                width: LAYOUT.dot,
                height: LAYOUT.dot,
                borderRadius: 999,
                background: "var(--slide-red)",
              }}
            />
            é uma ruptura.
          </span>
        </div>

        <div
          className="grid items-center"
          style={{
            gridTemplateColumns: `${LAYOUT.whoColumn}px repeat(6, 1fr) ${LAYOUT.totalColumn}px ${LAYOUT.sevColumn}px`,
            gridTemplateRows: `auto repeat(${execucao.length}, ${LAYOUT.rowHeight}px)`,
            columnGap: 8,
          }}
        >
          {/* cabeçalho */}
          <span />
          {tarefas.map((t) => (
            <span
              key={t.id}
              className="slide-body text-center"
              style={{ fontWeight: 800, paddingBottom: 14 }}
            >
              {t.id}
            </span>
          ))}
          <span
            className="slide-caption"
            style={{ color: "var(--slide-muted)", paddingBottom: 14 }}
          >
            Rupturas
          </span>
          <span
            className="slide-caption text-right"
            style={{ color: "var(--slide-muted)", paddingBottom: 14 }}
          >
            Sev. média
          </span>

          {/* uma linha por avaliador */}
          {execucao.map((e) => {
            const Icon = platformIcon[e.tipo];
            return (
              <Fragment key={e.nome}>
                <div className="flex h-full items-center" style={{ gap: 18, borderTop: line }}>
                  <span
                    className="flex shrink-0 items-center justify-center"
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 999,
                      background: e.tipo === "agente" ? "var(--slide-red)" : "var(--slide-soft)",
                      color: e.tipo === "agente" ? "#fff" : "var(--slide-fg)",
                    }}
                  >
                    <Icon size={28} strokeWidth={2.2} />
                  </span>
                  <div className="flex flex-col">
                    <span className="slide-body" style={{ fontWeight: 700 }}>
                      {e.nome}
                    </span>
                    <span
                      className="slide-caption"
                      style={{ fontSize: 20, color: "var(--slide-muted)" }}
                    >
                      {e.plataforma}
                    </span>
                  </div>
                </div>
                {e.rupturas.map((n, i) => (
                  <div
                    key={i}
                    className="flex h-full items-center justify-center"
                    style={{ borderTop: line }}
                    title={`${e.nome} · ${tarefas[i].id}: ${n} ruptura(s)`}
                  >
                    <Dots n={n} />
                  </div>
                ))}
                <div className="flex h-full items-center" style={{ gap: 14, borderTop: line }}>
                  <span
                    style={{
                      height: 18,
                      width: (e.total / maxTotal) * (LAYOUT.totalColumn - 70),
                      borderRadius: "0 4px 4px 0",
                      background: "var(--slide-red)",
                    }}
                  />
                  <span className="slide-body slide-num" style={{ fontWeight: 800 }}>
                    {e.total}
                  </span>
                </div>
                <div
                  className="slide-body slide-num flex h-full items-center justify-end"
                  style={{ borderTop: line, fontWeight: 600 }}
                >
                  {fmt(e.severidadeMedia, 1)}
                </div>
              </Fragment>
            );
          })}
        </div>

        <div
          className="flex items-center"
          style={{ gap: 12, color: "var(--slide-muted)", marginTop: 8 }}
        >
          <Info size={22} />
          <span className="slide-caption" style={{ fontSize: 21 }}>
            Os avaliadores eram o próprio squad: funciona mais como inspeção guiada por tarefas do
            que como teste com usuários representativos.
          </span>
        </div>
      </div>
    </SlideLayout>
  );
}

const line = "2px solid var(--slide-line)";

/** Um ponto por ruptura, até três por linha. */
function Dots({ n }: { n: number }) {
  if (n === 0) {
    return (
      <span className="slide-body" style={{ color: "var(--slide-muted)" }}>
        –
      </span>
    );
  }
  const width = LAYOUT.dotsPerLine * LAYOUT.dot + (LAYOUT.dotsPerLine - 1) * 6;
  return (
    <div className="flex flex-wrap" style={{ width, gap: 6 }}>
      {Array.from({ length: n }, (_, i) => (
        <span
          key={i}
          style={{
            width: LAYOUT.dot,
            height: LAYOUT.dot,
            borderRadius: 999,
            background: "var(--slide-red)",
          }}
        />
      ))}
    </div>
  );
}
