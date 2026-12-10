import { Fragment } from "react";
import { ArrowDown, Brain, Hand, ScanEye } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { Phone } from "../Phone";

const loop = [
  { icon: ScanEye, name: "Lê a tela", d: "como lista de elementos de acessibilidade" },
  { icon: Brain, name: "Decide", d: "Claude Opus 5.5" },
  { icon: Hand, name: "Age", d: "toque, digitação, rolagem ou pinça" },
];

const stats = [
  { big: "7,1 min", d: "nas 6 tarefas" },
  { big: "US$ 2,08", d: "de custo" },
  { big: "22", d: "rupturas, 9 só dele" },
];

// Captura com os elementos numerados e trechos de runs\destaques.
const screens: { image: string; video?: string; caption?: string; alt: string }[] = [
  {
    image: "/niel/t1-busca-visao-do-agente.jpg",
    caption: "O que ele lê: cada caixa é um elemento",
    alt: "Resultados da busca com cada elemento numerado, como o agente vê",
  },
  {
    image: "/niel/3-t2-excluir-escondido-em-editar.jpg",
    video: "/niel/3-t2-excluir-escondido-em-editar.mp4",
    alt: "Vídeo da T2: o agente segura o Pin, abre Edit e acha Delete this Pin",
  },
  {
    image: "/niel/5-t3-tune-feed-so-no-fim.jpg",
    video: "/niel/5-t3-tune-feed-so-no-fim.mp4",
    alt: "Vídeo da T3: o controle Tune feed aparece num aviso depois de See less",
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 44,
  /** Largura da coluna da esquerda (ciclo e números). */
  leftColumn: 600,
  /** Diâmetro dos círculos do ciclo lê → decide → age. */
  loopIcon: 76,
  /** Largura de cada celular. */
  phoneWidth: 228,
};

export default function Niel({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Coleta com o agente NIEL</SlideTitle>

        <div className="flex flex-1 items-start justify-between">
          {/* como funciona e quanto custou */}
          <div className="flex flex-col" style={{ width: LAYOUT.leftColumn, gap: 36 }}>
            <div className="flex flex-col" style={{ gap: 6 }}>
              {loop.map((s, i) => (
                <Fragment key={s.name}>
                  <div className="flex items-center" style={{ gap: 22 }}>
                    <span
                      className="flex shrink-0 items-center justify-center"
                      style={{
                        width: LAYOUT.loopIcon,
                        height: LAYOUT.loopIcon,
                        borderRadius: 999,
                        background: i === 1 ? "var(--slide-red)" : "var(--slide-fg)",
                        color: "#fff",
                      }}
                    >
                      <s.icon size={LAYOUT.loopIcon * 0.5} strokeWidth={2} />
                    </span>
                    <div className="flex flex-col">
                      <span className="slide-body" style={{ fontWeight: 800 }}>
                        {s.name}
                      </span>
                      <span className="slide-caption" style={{ color: "#444" }}>
                        {s.d}
                      </span>
                    </div>
                  </div>
                  {i < loop.length - 1 && (
                    <ArrowDown
                      size={28}
                      color="var(--slide-muted)"
                      strokeWidth={2.4}
                      style={{ marginLeft: LAYOUT.loopIcon / 2 - 14 }}
                    />
                  )}
                </Fragment>
              ))}
              <span className="slide-caption" style={{ color: "var(--slide-muted)", marginTop: 8 }}>
                a cada passo, com cada tarefa gravada em vídeo
              </span>
            </div>

            <div className="grid grid-cols-3" style={{ gap: 12 }}>
              {stats.map((s) => (
                <div
                  key={s.big}
                  className="slide-pin flex flex-col"
                  style={{ padding: "18px 18px", gap: 4, borderRadius: 24 }}
                >
                  <span
                    className="slide-display slide-num"
                    style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.1, whiteSpace: "nowrap" }}
                  >
                    {s.big}
                  </span>
                  <span className="slide-caption" style={{ fontSize: 20, color: "#444" }}>
                    {s.d}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* o que ele vê e o que fica gravado */}
          {screens.map((sc) => (
            <figure
              key={sc.image}
              className="m-0 flex flex-col items-center"
              style={{ gap: 16, width: LAYOUT.phoneWidth + 60 }}
            >
              <Phone image={sc.image} video={sc.video} width={LAYOUT.phoneWidth} alt={sc.alt} />
              {sc.caption && (
                <figcaption
                  className="slide-caption text-center"
                  style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.3 }}
                >
                  {sc.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
