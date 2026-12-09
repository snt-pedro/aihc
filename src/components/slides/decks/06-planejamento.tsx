import { ClipboardList } from "lucide-react";
import {
  SlideLayout,
  SlideTitle,
  StageTag,
  TodoBox,
  Verdict,
  type SlideProps,
} from "../SlideLayout";
import { Phone, type Mark } from "../Phone";

const cases: {
  task: string;
  script: string;
  reality: string;
  image: string;
  video?: string;
  marks?: Mark[];
  alt: string;
}[] = [
  {
    task: "T3",
    script: "Tocar em “Ajustar feed inicial”",
    reality: "A opção se chama “Refinar suas recomendações”",
    image: "/niel/t3-configuracoes-visao-do-agente.jpg",
    marks: [{ top: 37, left: 0.5, width: 99, height: 5.2 }],
    alt: "Configurações do Pinterest com a opção Refine your recommendations destacada",
  },
  {
    task: "T4",
    script: "Tocar na imagem para abri-la em tela cheia (os botões somem)",
    reality: "“Nada aconteceu”: os ícones continuaram sobre a foto",
    image: "/niel/6-t4-foto-sem-visualizacao-limpa.jpg",
    marks: [
      { top: 5.5, left: 1, width: 98, height: 7 },
      { top: 60, left: 1, width: 98, height: 39 },
    ],
    alt: "Foto ampliada do vestido com botões por cima e folha de Pins relacionados",
  },
  {
    task: "T6",
    script: "Abrir o Pin e ler os “Cliques de saída”",
    reality: "Métricas só em conta comercial: todos esbarraram nisso",
    image: "/niel/1-t6-metricas-so-conta-comercial.jpg",
    video: "/niel/1-t6-metricas-so-conta-comercial.mp4",
    alt: "Pin publicado sem métricas, só com o convite para mudar para conta comercial",
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 40,
  /** Largura da coluna da esquerda (veredito). */
  leftColumn: 470,
  /** Espaço entre a coluna da esquerda e os celulares. */
  columnsGap: 56,
  /** Largura de cada celular. */
  phoneWidth: 196,
  /** Espaço entre os três casos. */
  casesGap: 28,
};

export default function Planejamento({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          Acertou os problemas, <span style={{ color: "var(--slide-red)" }}>imaginou</span> a
          interface
        </SlideTitle>

        <div className="flex flex-1" style={{ gap: LAYOUT.columnsGap }}>
          {/* veredito */}
          <div className="flex flex-col" style={{ width: LAYOUT.leftColumn, gap: 22 }}>
            <StageTag n={1} name="Planejamento" icon={ClipboardList} />
            <div className="flex items-start" style={{ gap: 18 }}>
              <Verdict ok />
              <span className="slide-body" style={{ fontSize: 27 }}>
                <b>Problemas certos:</b> as 6 tarefas geraram rupturas para 3 ou 4 dos 4 avaliadores
              </span>
            </div>
            <div className="flex items-start" style={{ gap: 18 }}>
              <Verdict ok={false} />
              <span className="slide-body" style={{ fontSize: 27 }}>
                <b>Caminhos inventados:</b> o roteiro descrevia telas e botões que não existiam
              </span>
            </div>
            <div className="flex flex-col" style={{ gap: 12, marginTop: "auto" }}>
              <TodoBox>ferramenta usada, prompt e trecho da resposta com a classificação</TodoBox>
              <TodoBox>o que o squad mudou no roteiro antes do teste</TodoBox>
            </div>
          </div>

          {/* roteiro × interface */}
          <div className="flex flex-1 justify-between" style={{ gap: LAYOUT.casesGap }}>
            {cases.map((c) => (
              <div key={c.task} className="flex flex-1 flex-col items-center" style={{ gap: 16 }}>
                <div
                  className="flex w-full flex-col"
                  style={{
                    padding: "16px 22px",
                    gap: 4,
                    borderRadius: 24,
                    borderBottomLeftRadius: 6,
                    background: "var(--slide-fg)",
                    color: "var(--slide-bg)",
                    minHeight: 112,
                  }}
                >
                  <span
                    style={{ fontSize: 17, fontWeight: 700, letterSpacing: "0.12em", opacity: 0.6 }}
                  >
                    {c.task} · O ROTEIRO DIZIA
                  </span>
                  <span style={{ fontSize: 22, lineHeight: 1.3, fontWeight: 600 }}>{c.script}</span>
                </div>
                <Phone
                  image={c.image}
                  video={c.video}
                  width={LAYOUT.phoneWidth}
                  marks={c.marks}
                  alt={c.alt}
                />
                <div className="flex w-full items-start" style={{ gap: 12 }}>
                  <Verdict ok={false} size={32} />
                  <span className="slide-caption" style={{ fontSize: 22, fontWeight: 600 }}>
                    {c.reality}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
