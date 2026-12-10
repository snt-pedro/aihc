import type { ReactNode } from "react";
import { AlertTriangle, Check, UserRound, X, type LucideIcon } from "lucide-react";
import { SlideLayout, SlideTitle, TodoBox, type SlideProps } from "../SlideLayout";
import { execucao, fmt } from "@/lib/dados";

const columns: { name: string; icon: LucideIcon; red: boolean; items: ReactNode[] }[] = [
  {
    name: "Ganhos",
    icon: Check,
    red: false,
    items: [
      "Tarefas com critérios verificáveis e relatórios comparáveis",
      "Com o agente: mais rupturas, vídeo como evidência e achados de acessibilidade",
    ],
  },
  {
    name: "Limitações",
    icon: X,
    red: true,
    items: [
      "Descreveu a interface que imaginava (T3, T4 e T6)",
      "O agente só vê o que a interface expõe: não viu o rótulo de anúncio nem o zoom que volta",
    ],
  },
  {
    name: "Riscos",
    icon: AlertTriangle,
    red: true,
    items: ["Confundir falha da IA com problema da interface", <SeverityItem key="sev" />],
  },
];

const humanOnly = [
  "Viram o rótulo discreto dos anúncios e os modais na Web",
  "Separaram falhas da IA de problemas reais",
  "Explicaram diferenças entre plataformas",
];

const bySeverity = [...execucao].sort((a, b) => b.severidadeMedia - a.severidadeMedia);

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e as colunas. */
  titleGap: 44,
  /** Espaço entre as três colunas. */
  columnsGap: 32,
  /** Espaço interno dos cartões. */
  cardPadding: "22px 26px",
  /** Largura máxima da barra de severidade (escala de 0 a 4). */
  sevBarWidth: 220,
};

export default function GanhosLimites({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Discussão">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Ganhos, limitações e riscos</SlideTitle>

        <div className="grid grid-cols-3" style={{ gap: LAYOUT.columnsGap }}>
          {columns.map((c) => (
            <div key={c.name} className="flex flex-col" style={{ gap: 14 }}>
              <div className="flex items-center" style={{ gap: 14 }}>
                <span
                  className="flex items-center justify-center"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 999,
                    background: c.red ? "var(--slide-red)" : "var(--slide-fg)",
                    color: "#fff",
                  }}
                >
                  <c.icon size={26} strokeWidth={3} />
                </span>
                <span className="slide-subtitle" style={{ fontSize: 40, fontWeight: 800 }}>
                  {c.name}
                </span>
              </div>
              {c.items.map((item, i) => (
                <div
                  key={i}
                  className={c.red ? "flex flex-col" : "slide-pin flex flex-col"}
                  style={{
                    padding: LAYOUT.cardPadding,
                    borderRadius: 24,
                    border: c.red ? "2px solid var(--slide-red)" : undefined,
                    minHeight: 120,
                    justifyContent: "center",
                  }}
                >
                  <span className="slide-caption" style={{ fontSize: 24, lineHeight: 1.3 }}>
                    {item}
                  </span>
                </div>
              ))}
              {c.name === "Ganhos" && <TodoBox>tempo gasto em cada etapa, com e sem IA</TodoBox>}
            </div>
          ))}
        </div>

        {/* o que dependeu do julgamento humano */}
        <div className="flex items-stretch" style={{ gap: 14, marginTop: "auto" }}>
          <div
            className="flex shrink-0 items-center"
            style={{
              gap: 12,
              padding: "0 26px",
              borderRadius: 24,
              background: "var(--slide-fg)",
              color: "var(--slide-bg)",
            }}
          >
            <UserRound size={28} />
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.1em" }}>
              SÓ AS PESSOAS
            </span>
          </div>
          {humanOnly.map((h) => (
            <div
              key={h}
              className="slide-pin-outline flex flex-1 items-center"
              style={{ padding: "16px 22px", borderRadius: 24 }}
            >
              <span className="slide-caption" style={{ fontSize: 22 }}>
                {h}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

/** Confiar na classificação: a severidade média do Avelino destoa dos demais (0 a 4). */
function SeverityItem() {
  const max = bySeverity[0].severidadeMedia;
  return (
    <span className="flex flex-col" style={{ gap: 10 }}>
      Confiar na classificação da IA
      <span className="flex flex-col" style={{ gap: 4 }}>
        {bySeverity.map((e) => {
          const top = e.severidadeMedia === max;
          return (
            <span key={e.nome} className="flex items-center" style={{ gap: 10, fontSize: 19 }}>
              <span style={{ width: 84, fontWeight: top ? 800 : 500 }}>{e.nome}</span>
              <span
                style={{
                  height: 12,
                  width: (e.severidadeMedia / 4) * LAYOUT.sevBarWidth,
                  borderRadius: "0 4px 4px 0",
                  background: top ? "var(--slide-red)" : "var(--slide-muted)",
                }}
              />
              <span className="slide-num" style={{ fontWeight: 700 }}>
                {fmt(e.severidadeMedia, 1)}
              </span>
            </span>
          );
        })}
        <span style={{ fontSize: 17, color: "var(--slide-muted)" }}>severidade média (0–4)</span>
      </span>
    </span>
  );
}
