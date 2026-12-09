import { Fragment } from "react";
import { ArrowRight, Brain, Hand, ScanEye, Smartphone } from "lucide-react";
import { SlideLayout, SlideTitle, StageTag, TodoBox, type SlideProps } from "../SlideLayout";
import { Phone } from "../Phone";

const loop = [
  { icon: ScanEye, name: "Lê a tela", d: "lista de elementos de acessibilidade" },
  { icon: Brain, name: "Decide", d: "Claude Opus 5.5" },
  { icon: Hand, name: "Age", d: "toque · digitação · rolagem · pinça" },
];

const stats = [
  { big: "7,1 min", d: "de navegação nas 6 tarefas" },
  { big: "US$ 2,08", d: "de custo de API" },
  { big: "40 → 80", d: "passos: T1 e T3 refeitas" },
];

const constraints = [
  "Não abra nenhum anúncio (T1)",
  "Não converta a conta para conta comercial (T6)",
];

// Cores dos toques marcados nos vídeos do NIEL.
const touchLegend = [
  { color: "#e53935", label: "toque" },
  { color: "#fb8c00", label: "segurado" },
  { color: "#1e88e5", label: "digitação" },
  { color: "#43a047", label: "rolagem" },
  { color: "#d81b60", label: "pinça" },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 36,
  /** Largura dos dois celulares. */
  phoneWidth: 248,
  /** Espaço entre os celulares e a coluna do meio. */
  columnsGap: 56,
  /** Diâmetro dos círculos do ciclo lê → decide → age. */
  loopIcon: 84,
};

export default function Coleta({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          Pedro delegou a execução a um <span style={{ color: "var(--slide-red)" }}>agente</span>
        </SlideTitle>

        <div className="flex flex-1 items-start" style={{ gap: LAYOUT.columnsGap }}>
          {/* o que o agente lê */}
          <figure className="m-0 flex flex-col items-center" style={{ gap: 14 }}>
            <Phone
              image="/niel/t1-busca-visao-do-agente.jpg"
              width={LAYOUT.phoneWidth}
              alt="Resultados da busca com cada elemento numerado, como o agente vê"
            />
            <figcaption
              className="slide-caption text-center"
              style={{ width: LAYOUT.phoneWidth + 40 }}
            >
              <b>O que ele lê</b>
              <br />
              <span style={{ color: "#444", fontSize: 21 }}>cada caixa é um elemento</span>
            </figcaption>
          </figure>

          {/* como funciona */}
          <div className="flex flex-1 flex-col" style={{ gap: 26 }}>
            <div className="flex items-center justify-between">
              <StageTag n={2} name="Coleta" icon={Smartphone} />
              <span className="slide-caption" style={{ color: "var(--slide-muted)" }}>
                NIEL · agente para apps Android, em emulador
              </span>
            </div>

            {/* ciclo */}
            <div className="flex flex-col" style={{ gap: 10 }}>
              <div className="flex items-start justify-between">
                {loop.map((s, i) => (
                  <Fragment key={s.name}>
                    <div
                      className="flex flex-col items-center text-center"
                      style={{ gap: 10, width: 230 }}
                    >
                      <span
                        className="flex items-center justify-center"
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
                      <span className="slide-body" style={{ fontWeight: 800 }}>
                        {s.name}
                      </span>
                      <span className="slide-caption" style={{ fontSize: 21, color: "#444" }}>
                        {s.d}
                      </span>
                    </div>
                    {i < loop.length - 1 && (
                      <ArrowRight
                        size={36}
                        color="var(--slide-muted)"
                        strokeWidth={2.4}
                        style={{ marginTop: LAYOUT.loopIcon / 2 - 18 }}
                      />
                    )}
                  </Fragment>
                ))}
              </div>
              {/* volta do ciclo */}
              <svg
                viewBox="0 0 1000 60"
                preserveAspectRatio="none"
                style={{ width: "100%", height: 44 }}
              >
                <path
                  d="M 885 4 C 885 50, 860 52, 800 52 L 200 52 C 140 52, 115 50, 115 10"
                  fill="none"
                  stroke="var(--slide-muted)"
                  strokeWidth={3}
                  strokeDasharray="10 8"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 105 18 L 115 4 L 125 18"
                  fill="none"
                  stroke="var(--slide-muted)"
                  strokeWidth={3}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span
                className="slide-caption text-center"
                style={{ fontSize: 21, color: "var(--slide-muted)", marginTop: -6 }}
              >
                a cada passo; quando o app surpreende, anota o esperado e o observado
              </span>
            </div>

            {/* números */}
            <div className="grid grid-cols-3" style={{ gap: 14 }}>
              {stats.map((s) => (
                <div
                  key={s.big}
                  className="slide-pin flex flex-col"
                  style={{ padding: "18px 24px", gap: 2, borderRadius: 24 }}
                >
                  <span
                    className="slide-display slide-num"
                    style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1 }}
                  >
                    {s.big}
                  </span>
                  <span className="slide-caption" style={{ fontSize: 20, color: "#444" }}>
                    {s.d}
                  </span>
                </div>
              ))}
            </div>

            {/* entrada */}
            <div className="flex flex-wrap items-center" style={{ gap: 10 }}>
              <span className="slide-caption" style={{ fontSize: 22, fontWeight: 600 }}>
                Recebeu só o texto das tarefas, com restrições:
              </span>
              {constraints.map((c) => (
                <span
                  key={c}
                  className="slide-chip"
                  style={{ fontSize: 20, padding: "10px 16px", background: "#fff" }}
                >
                  “{c}”
                </span>
              ))}
            </div>

            <TodoBox>
              Julio, Jardel e Avelino: como cada um usou a IA na coleta (ou se não usou)
            </TodoBox>
          </div>

          {/* o que fica gravado */}
          <figure className="m-0 flex flex-col items-center" style={{ gap: 14 }}>
            <Phone
              image="/niel/7-t1-anuncios-sem-rotulo.jpg"
              video="/niel/7-t1-anuncios-sem-rotulo.mp4"
              width={LAYOUT.phoneWidth}
              alt="Vídeo da T1 com os toques do agente marcados"
            />
            <figcaption
              className="flex flex-col items-center text-center"
              style={{ width: LAYOUT.phoneWidth + 40, gap: 6 }}
            >
              <b className="slide-caption">O que fica gravado</b>
              <div className="flex flex-wrap justify-center" style={{ columnGap: 12, rowGap: 2 }}>
                {touchLegend.map((t) => (
                  <span
                    key={t.label}
                    className="inline-flex items-center"
                    style={{ gap: 6, fontSize: 18, color: "#444" }}
                  >
                    <span
                      style={{ width: 12, height: 12, borderRadius: 999, background: t.color }}
                    />
                    {t.label}
                  </span>
                ))}
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </SlideLayout>
  );
}
