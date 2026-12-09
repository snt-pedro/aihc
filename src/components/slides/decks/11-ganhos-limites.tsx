import { ClipboardList, Smartphone, Tags, UserRound, type LucideIcon } from "lucide-react";
import { SlideLayout, SlideTitle, TodoBox, Verdict, type SlideProps } from "../SlideLayout";
import { execucao, fmt } from "@/lib/dados";

const stages: {
  name: string;
  icon: LucideIcon;
  gain: string;
  loss: string;
  /** Pílulas que ilustram o ✗: um rótulo e os itens. */
  tags?: { label: string; items: string[] };
}[] = [
  {
    name: "Planejamento",
    icon: ClipboardList,
    gain: "Queixas reais viraram tarefas com critérios verificáveis; relatórios comparáveis",
    loss: "Descreveu a interface que imaginava: poupou a escrita e empurrou o custo para a execução",
    tags: { label: "Caminhos que não existiam", items: ["T3", "T4", "T6"] },
  },
  {
    name: "Coleta",
    icon: Smartphone,
    gain: "Mais rupturas, evidência rastreável em vídeo e problemas de acessibilidade",
    loss: "Só vê o que a interface expõe, e uma execução não esgota: as 2 rodadas da T1 acharam problemas diferentes",
    tags: {
      label: "Fora do alcance do agente",
      items: ["rótulo de anúncio", "zoom que volta sozinho"],
    },
  },
  {
    name: "Análise",
    icon: Tags,
    gain: "Classificação rápida, com o minuto do vídeo de cada ruptura",
    loss: "Falha da IA pode virar defeito do sistema; não reduziu o efeito do avaliador",
  },
];

const humanOnly = [
  "Viram o rótulo discreto dos anúncios e os modais na Web",
  "Separaram falhas da IA de problemas reais",
  "Explicaram diferenças entre plataformas: excluir Pin é direto na Web e escondido no Android",
];

const bySeverity = [...execucao].sort((a, b) => a.severidadeMedia - b.severidadeMedia);

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e as colunas. */
  titleGap: 36,
  /** Espaço entre as três colunas. */
  columnsGap: 28,
  /** Espaço interno dos cartões ✓ e ✗. */
  cardPadding: "20px 24px",
  /** Altura mínima dos cartões ✓, para alinhar as linhas. */
  gainHeight: 124,
  /** Largura máxima da barra de severidade (escala de 0 a 4). */
  sevBarWidth: 300,
};

export default function GanhosLimites({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Discussão crítica">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          Mais <span style={{ color: "var(--slide-red)" }}>rápido</span>, não mais consistente
        </SlideTitle>

        <div className="grid grid-cols-3" style={{ gap: LAYOUT.columnsGap }}>
          {stages.map((s) => (
            <div key={s.name} className="flex flex-col" style={{ gap: 14 }}>
              <div className="flex items-center" style={{ gap: 14 }}>
                <s.icon size={34} strokeWidth={2.2} color="var(--slide-red)" />
                <span className="slide-subtitle" style={{ fontSize: 38, fontWeight: 800 }}>
                  {s.name}
                </span>
              </div>
              <div
                className="slide-pin flex items-start"
                style={{
                  padding: LAYOUT.cardPadding,
                  gap: 16,
                  minHeight: LAYOUT.gainHeight,
                  borderRadius: 24,
                }}
              >
                <Verdict ok size={36} />
                <span className="slide-caption" style={{ fontSize: 22 }}>
                  {s.gain}
                </span>
              </div>
              <div
                className="flex flex-1 flex-col"
                style={{
                  padding: LAYOUT.cardPadding,
                  gap: 14,
                  borderRadius: 24,
                  border: "2px solid var(--slide-red)",
                }}
              >
                <div className="flex items-start" style={{ gap: 16 }}>
                  <Verdict ok={false} size={36} />
                  <span className="slide-caption" style={{ fontSize: 22 }}>
                    {s.loss}
                  </span>
                </div>
                {s.tags && (
                  <div className="flex flex-col" style={{ gap: 10, paddingLeft: 52, marginTop: 6 }}>
                    <span
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "var(--slide-muted)",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                      }}
                    >
                      {s.tags.label}
                    </span>
                    <div className="flex flex-wrap" style={{ gap: 8 }}>
                      {s.tags.items.map((t) => (
                        <span
                          key={t}
                          className="slide-chip"
                          style={{
                            fontSize: 20,
                            padding: "10px 16px",
                            background: "var(--slide-red-soft)",
                            color: "var(--slide-red)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {s.name === "Análise" && <SeverityBars />}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-stretch" style={{ gap: 14 }}>
          <div
            className="flex shrink-0 flex-col justify-center"
            style={{
              gap: 6,
              padding: "0 26px",
              borderRadius: 24,
              background: "var(--slide-fg)",
              color: "var(--slide-bg)",
            }}
          >
            <UserRound size={30} />
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.1em" }}>
              SÓ AS PESSOAS
            </span>
          </div>
          {humanOnly.map((h) => (
            <div
              key={h}
              className="slide-pin-outline flex flex-1 items-center"
              style={{ padding: "14px 22px", borderRadius: 24 }}
            >
              <span className="slide-caption" style={{ fontSize: 21 }}>
                {h}
              </span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: -14 }}>
          <TodoBox>estimar o tempo gasto em cada etapa, com e sem IA</TodoBox>
        </div>
      </div>
    </SlideLayout>
  );
}

/** Severidade média de cada avaliador, de 0 a 4: Avelino destoa dos demais. */
function SeverityBars() {
  const max = Math.max(...bySeverity.map((e) => e.severidadeMedia));
  return (
    <div className="flex flex-col" style={{ gap: 6, paddingLeft: 52 }}>
      <span
        style={{
          fontSize: 17,
          fontWeight: 700,
          color: "var(--slide-muted)",
          letterSpacing: "0.1em",
        }}
      >
        SEVERIDADE MÉDIA (0–4)
      </span>
      {bySeverity.map((e) => {
        const top = e.severidadeMedia === max;
        return (
          <div key={e.nome} className="flex items-center" style={{ gap: 10 }}>
            <span style={{ width: 84, fontSize: 19, fontWeight: top ? 800 : 500 }}>{e.nome}</span>
            <span
              style={{
                height: 14,
                width: (e.severidadeMedia / 4) * LAYOUT.sevBarWidth * 0.7,
                borderRadius: "0 4px 4px 0",
                background: top ? "var(--slide-red)" : "var(--slide-muted)",
              }}
            />
            <span className="slide-num" style={{ fontSize: 19, fontWeight: 700 }}>
              {fmt(e.severidadeMedia, 1)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
