import { ArrowRight, Bot, Monitor, Smartphone } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import type { Avaliador } from "@/lib/dados";

// Seção 4.2 do artigo: como cada avaliador usou a IA ao executar e registrar as tarefas.
const zones = [
  { label: "Depois da execução", span: 2, color: "rgba(189, 8, 28, 0.22)" },
  { label: "Durante a execução", span: 1, color: "rgba(189, 8, 28, 0.55)" },
  { label: "No lugar do avaliador", span: 1, color: "var(--slide-red)" },
];

const people: {
  nome: Avaliador;
  plataforma: string;
  icon: typeof Monitor;
  texto: string;
  ferramenta: string;
}[] = [
  {
    nome: "Avelino",
    plataforma: "Web",
    icon: Monitor,
    texto: "Executou sem IA. Depois, o Gemini organizou e redigiu as rupturas a partir do roteiro",
    ferramenta: "Gemini",
  },
  {
    nome: "Julio",
    plataforma: "Android",
    icon: Smartphone,
    texto: "Executou sem IA e anotou cada passo numa planilha. Depois, o Claude padronizou o texto",
    ferramenta: "Claude Sonnet 5.5",
  },
  {
    nome: "Jardel",
    plataforma: "Web",
    icon: Monitor,
    texto: "Usou o Gemini como guia, enviando uma captura de tela a cada passo",
    ferramenta: "Gemini",
  },
  {
    nome: "Pedro",
    plataforma: "Android · emulador",
    icon: Bot,
    texto: "Delegou a execução ao NIEL, um agente que ele desenvolveu",
    ferramenta: "NIEL · Claude Opus 5.5",
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e a faixa das zonas. */
  titleGap: 84,
  /** Espaço entre as colunas dos avaliadores. */
  columnsGap: 28,
  /** Diâmetro do avatar com as iniciais. */
  avatarSize: 104,
  /** Espessura da faixa colorida das zonas. */
  bandHeight: 16,
};

export default function Coleta({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <div className="flex flex-col" style={{ gap: 14 }}>
          <SlideTitle>Etapa 2: coleta</SlideTitle>
          <span className="slide-caption" style={{ color: "#444" }}>
            Cada avaliador escolheu como usar a IA ao executar e registrar as tarefas
          </span>
        </div>

        <div
          className="grid"
          style={{ gridTemplateColumns: "repeat(4, 1fr)", columnGap: LAYOUT.columnsGap, rowGap: 0 }}
        >
          {/* zonas: quando a IA entrou */}
          {zones.map((z, i) => (
            <div
              key={z.label}
              className="flex flex-col"
              style={{ gridColumn: `span ${z.span}`, gap: 14 }}
            >
              <span
                className="slide-kicker"
                style={{
                  fontSize: 20,
                  color: i === zones.length - 1 ? "var(--slide-red)" : "#444",
                }}
              >
                {z.label}
              </span>
              <span
                style={{
                  height: LAYOUT.bandHeight,
                  borderRadius: 999,
                  background: z.color,
                }}
              />
            </div>
          ))}

          {/* um cartão por avaliador */}
          {people.map((p) => (
            <div
              key={p.nome}
              className="slide-pin flex flex-col"
              style={{ marginTop: 28, padding: "36px 32px", gap: 22 }}
            >
              <div className="flex items-center" style={{ gap: 20 }}>
                <span
                  className="flex shrink-0 items-center justify-center"
                  style={{
                    width: LAYOUT.avatarSize,
                    height: LAYOUT.avatarSize,
                    borderRadius: 999,
                    background: p.nome === "Pedro" ? "var(--slide-red)" : "var(--slide-fg)",
                    color: "#fff",
                    fontSize: LAYOUT.avatarSize * 0.36,
                    fontWeight: 800,
                  }}
                >
                  {p.nome.slice(0, 2)}
                </span>
                <div className="flex flex-col">
                  <span className="slide-body" style={{ fontWeight: 800, fontSize: 32 }}>
                    {p.nome}
                  </span>
                  <span
                    className="slide-caption inline-flex items-center"
                    style={{ gap: 8, color: "var(--slide-muted)", fontSize: 21 }}
                  >
                    <p.icon size={20} strokeWidth={2.2} />
                    {p.plataforma}
                  </span>
                </div>
              </div>
              <span className="slide-body" style={{ fontSize: 27, lineHeight: 1.35 }}>
                {p.texto}
              </span>
              <span
                className="slide-chip self-start"
                style={{
                  marginTop: "auto",
                  fontSize: 20,
                  padding: "10px 16px",
                  background: p.nome === "Pedro" ? "var(--slide-red)" : "#fff",
                  color: p.nome === "Pedro" ? "#fff" : "var(--slide-fg)",
                }}
              >
                {p.ferramenta}
              </span>
            </div>
          ))}
        </div>

        <div
          className="flex items-center self-end"
          style={{ gap: 12, color: "var(--slide-muted)", marginTop: -36 }}
        >
          <span className="slide-caption" style={{ fontSize: 21 }}>
            mais trabalho entregue à IA
          </span>
          <ArrowRight size={26} strokeWidth={2.4} />
        </div>
      </div>
    </SlideLayout>
  );
}
