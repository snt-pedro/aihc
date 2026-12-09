import { ArrowDown, Tags } from "lucide-react";
import {
  SlideLayout,
  SlideTitle,
  StageTag,
  TodoBox,
  Verdict,
  type SlideProps,
} from "../SlideLayout";
import { Phone } from "../Phone";

const flow = [
  { name: "Registro da tarefa", d: "o que o agente pensou, as ações, as notas e as telas" },
  { name: "Modelo lista as rupturas", d: "heurística · severidade · minuto do vídeo" },
  { name: "Revisão dos vídeos", d: "corrigiu uma ruptura da T4" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 36,
  /** Largura da coluna do fluxo (esquerda). */
  flowColumn: 380,
  /** Largura dos celulares. */
  phoneWidth: 226,
  /** Espaço entre as colunas. */
  columnsGap: 48,
};

export default function Analise({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          O modelo classificou; o <span style={{ color: "var(--slide-red)" }}>vídeo</span> corrigiu
        </SlideTitle>

        <div className="flex flex-1 items-start" style={{ gap: LAYOUT.columnsGap }}>
          {/* fluxo */}
          <div className="flex flex-col" style={{ width: LAYOUT.flowColumn, gap: 14 }}>
            <StageTag n={3} name="Análise" icon={Tags} />
            {flow.map((f, i) => (
              <div key={f.name} className="flex flex-col items-start" style={{ gap: 14 }}>
                <div
                  className="flex w-full flex-col"
                  style={{
                    padding: "18px 22px",
                    gap: 4,
                    borderRadius: 24,
                    background:
                      i === flow.length - 1 ? "var(--slide-red-soft)" : "var(--slide-soft)",
                    border:
                      i === flow.length - 1
                        ? "2px solid var(--slide-red)"
                        : "2px solid transparent",
                  }}
                >
                  <span className="slide-body" style={{ fontSize: 26, fontWeight: 800 }}>
                    {f.name}
                  </span>
                  <span className="slide-caption" style={{ fontSize: 20, color: "#444" }}>
                    {f.d}
                  </span>
                </div>
                {i < flow.length - 1 && (
                  <ArrowDown
                    size={28}
                    color="var(--slide-muted)"
                    strokeWidth={2.4}
                    style={{ marginLeft: 22 }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* T4: vídeo + árvore de acessibilidade */}
          <div className="flex" style={{ gap: 24 }}>
            <figure className="m-0 flex flex-col items-center" style={{ gap: 12 }}>
              <Phone
                image="/niel/6-t4-foto-sem-visualizacao-limpa.jpg"
                video="/niel/6-t4-foto-sem-visualizacao-limpa.mp4"
                width={LAYOUT.phoneWidth}
                alt="Vídeo da T4: a pinça do agente cai sobre o botão Close"
              />
              <figcaption
                className="slide-caption text-center"
                style={{ fontSize: 20, width: LAYOUT.phoneWidth }}
              >
                <b>T4 em vídeo</b>
                <br />
                <span style={{ color: "#444" }}>a pinça cai sobre “Close”</span>
              </figcaption>
            </figure>
            <figure className="m-0 flex flex-col items-center" style={{ gap: 12 }}>
              <Phone
                image="/niel/t4-visualizador-visao-do-agente.jpg"
                width={LAYOUT.phoneWidth}
                marks={[
                  {
                    top: 12,
                    left: 3,
                    width: 94,
                    height: 46,
                    dashed: true,
                    label: "foto: sem elemento",
                  },
                ]}
                alt="Visualizador da T4 como o agente vê: a foto não tem elemento próprio"
              />
              <figcaption
                className="slide-caption text-center"
                style={{ fontSize: 20, width: LAYOUT.phoneWidth }}
              >
                <b>O que o agente lia</b>
                <br />
                <span style={{ color: "#444" }}>só botões e a folha</span>
              </figcaption>
            </figure>
          </div>

          {/* correção e risco */}
          <div className="flex flex-1 flex-col" style={{ gap: 18 }}>
            <div
              className="slide-pin-outline flex flex-col"
              style={{ padding: "22px 26px", gap: 14, background: "#fff" }}
            >
              <div className="flex items-start" style={{ gap: 14 }}>
                <Verdict ok={false} size={38} />
                <span className="slide-caption" style={{ fontSize: 23 }}>
                  <b>Falha do agente</b>, não da interface: a pinça fechou o visualizador
                </span>
              </div>
              <div className="flex items-start" style={{ gap: 14 }}>
                <Verdict ok size={38} />
                <span className="slide-caption" style={{ fontSize: 23 }}>
                  <b>Achado real:</b> a foto não aparece na árvore de acessibilidade
                </span>
              </div>
            </div>

            <div
              className="flex flex-col"
              style={{
                padding: "22px 26px",
                gap: 10,
                borderRadius: 28,
                borderBottomLeftRadius: 8,
                background: "var(--slide-fg)",
                color: "var(--slide-bg)",
              }}
            >
              <span
                style={{ fontSize: 17, fontWeight: 700, letterSpacing: "0.12em", opacity: 0.6 }}
              >
                A MÃO DA IA NOS RELATÓRIOS
              </span>
              <span style={{ fontSize: 23, lineHeight: 1.35 }}>
                Severidade 4 porque “a maioria das usuárias nem saiba que a ferramenta existe”
              </span>
              <span style={{ fontSize: 20, lineHeight: 1.35, color: "#ff8a95", fontWeight: 600 }}>
                …a partir de uma única pessoa observada
              </span>
            </div>
            <TodoBox>confirmar se esse texto foi gerado com IA</TodoBox>
            <TodoBox>
              Julio, Jardel e Avelino: a IA sugeriu heurística e severidade? O que foi aceito,
              editado ou descartado?
            </TodoBox>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
