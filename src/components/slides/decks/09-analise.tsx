import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import type { Avaliador } from "@/lib/dados";

// Seção 4.3 do artigo: o que a IA fez na classificação e o que cada avaliador fez com isso.
const rows: { nome: Avaliador; ferramenta: string; ia: string; equipe: ReactNode }[] = [
  {
    nome: "Jardel",
    ferramenta: "Gemini",
    ia: "Sugeriu heurística e severidade a partir dos relatos e capturas",
    equipe: "Virou rascunho; casos ambíguos (H3/H5, H6/H10) ficaram para o grupo",
  },
  {
    nome: "Avelino",
    ferramenta: "Gemini",
    ia: "Montou as tabelas com heurística, severidade e justificativa",
    equipe: "Classificações mantidas e levadas à revisão do grupo",
  },
  {
    nome: "Julio",
    ferramenta: "Claude Sonnet 5.5",
    ia: "Classificou à mão; depois, a IA leu a planilha atrás de violações a mais",
    equipe: <Suggestions accepted={9} discarded={4} />,
  },
  {
    nome: "Pedro",
    ferramenta: "NIEL",
    ia: "Listou as rupturas com heurística, severidade e minuto do vídeo",
    equipe: "O vídeo corrigiu uma: na T4, a pinça do agente caiu em “Close”",
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e as linhas. */
  titleGap: 48,
  /** Largura da coluna com o avatar e o nome. */
  whoColumn: 230,
  /** Largura da coluna da citação (direita). */
  quoteColumn: 470,
  /** Espaço entre as linhas e a citação. */
  columnsGap: 56,
  /** Diâmetro do avatar. */
  avatarSize: 64,
};

export default function Analise({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Etapa 3: análise e classificação</SlideTitle>

        <div className="flex flex-1 items-start" style={{ gap: LAYOUT.columnsGap }}>
          {/* uma linha por avaliador */}
          <div
            className="grid flex-1 items-center"
            style={{
              gridTemplateColumns: `${LAYOUT.whoColumn}px 1fr 40px 1fr`,
              columnGap: 20,
            }}
          >
            <span />
            <span className="slide-kicker" style={{ fontSize: 20, color: "var(--slide-muted)" }}>
              A IA
            </span>
            <span />
            <span className="slide-kicker" style={{ fontSize: 20, color: "var(--slide-muted)" }}>
              O avaliador
            </span>

            {rows.map((r) => (
              <Row key={r.nome} {...r} />
            ))}
          </div>

          {/* a mão da IA no texto */}
          <div
            className="flex flex-col"
            style={{
              width: LAYOUT.quoteColumn,
              marginTop: 44,
              padding: "36px 38px",
              gap: 20,
              borderRadius: 32,
              borderBottomLeftRadius: 8,
              background: "var(--slide-fg)",
              color: "var(--slide-bg)",
            }}
          >
            <span style={{ fontSize: 19, fontWeight: 700, letterSpacing: "0.12em", opacity: 0.6 }}>
              SEVERIDADE 4 NUM RELATÓRIO
            </span>
            <span style={{ fontSize: 34, fontWeight: 700, lineHeight: 1.25 }}>
              “…faz com que a maioria das usuárias nem saiba que a ferramenta existe”
            </span>
            <span style={{ fontSize: 23, lineHeight: 1.4, opacity: 0.8 }}>
              Texto do Gemini, que generalizou a partir de uma única observação
            </span>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

const line = "2px solid var(--slide-line)";

function Row({ nome, ferramenta, ia, equipe }: (typeof rows)[number]) {
  return (
    <>
      <div className="flex items-center self-stretch" style={{ gap: 16, borderTop: line }}>
        <span
          className="flex shrink-0 items-center justify-center"
          style={{
            width: LAYOUT.avatarSize,
            height: LAYOUT.avatarSize,
            borderRadius: 999,
            background: nome === "Pedro" ? "var(--slide-red)" : "var(--slide-fg)",
            color: "#fff",
            fontSize: LAYOUT.avatarSize * 0.38,
            fontWeight: 800,
          }}
        >
          {nome.slice(0, 2)}
        </span>
        <span className="slide-body" style={{ fontWeight: 800 }}>
          {nome}
        </span>
      </div>
      <div
        className="flex flex-col items-start self-stretch"
        style={{ gap: 10, padding: "22px 0", borderTop: line }}
      >
        <span
          className="slide-chip"
          style={{ fontSize: 18, padding: "6px 14px", background: "#fff" }}
        >
          {ferramenta}
        </span>
        <span className="slide-caption" style={{ fontSize: 23, lineHeight: 1.3 }}>
          {ia}
        </span>
      </div>
      <div className="flex items-center justify-center self-stretch" style={{ borderTop: line }}>
        <ArrowRight size={28} color="var(--slide-muted)" strokeWidth={2.4} />
      </div>
      <div
        className="flex items-center self-stretch"
        style={{ padding: "22px 0", borderTop: line }}
      >
        <span className="slide-caption" style={{ fontSize: 23, lineHeight: 1.3, fontWeight: 600 }}>
          {equipe}
        </span>
      </div>
    </>
  );
}

/** Sugestões da IA que o avaliador aceitou (cheias) e descartou (vazadas). */
function Suggestions({ accepted, discarded }: { accepted: number; discarded: number }) {
  const square = (filled: boolean, i: number) => (
    <span
      key={i}
      style={{
        width: 18,
        height: 18,
        borderRadius: 4,
        background: filled ? "var(--slide-red)" : "transparent",
        border: filled ? "none" : "2px solid var(--slide-muted)",
      }}
    />
  );
  return (
    <span className="flex flex-col" style={{ gap: 8 }}>
      <span className="flex items-center" style={{ gap: 5 }}>
        {Array.from({ length: accepted }, (_, i) => square(true, i))}
        <span style={{ width: 10 }} />
        {Array.from({ length: discarded }, (_, i) => square(false, accepted + i))}
      </span>
      <span>
        <span style={{ color: "var(--slide-red)" }}>{accepted} aceitas</span>
        <span style={{ color: "var(--slide-muted)", fontWeight: 500 }}>
          {" "}
          · {discarded} descartadas
        </span>
      </span>
    </span>
  );
}
