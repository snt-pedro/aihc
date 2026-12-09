import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { Phone } from "../Phone";

// Trechos de runs\destaques; "foundBy" = quantos dos 4 avaliadores registraram o problema
// (comparação com a equipe no relatório do NIEL).
const clips = [
  {
    file: "3-t2-excluir-escondido-em-editar",
    task: "T2",
    h: "H6 · 3",
    text: "Para desfazer o salvamento: segurar o Pin, “Edit” e “Delete this Pin”",
    foundBy: 3,
  },
  {
    file: "2-t2-deleted-com-sala-ainda-marcado",
    task: "T2",
    h: "H1 · 3",
    text: "Aparece “Deleted!”, mas o botão “Sala” continua, como se o Pin seguisse salvo",
    foundBy: 2,
  },
  {
    file: "4-t3-arquivar-pasta-nao-muda-feed",
    task: "T3",
    h: "H1 · 3",
    text: "Arquiva a pasta “Receitas” e o feed continua cheio de salgados",
    foundBy: 1,
  },
  {
    file: "5-t3-tune-feed-so-no-fim",
    task: "T3",
    h: "H6 · 3",
    text: "Depois de 44 passos, “Tune feed” aparece por acaso, num aviso",
    foundBy: 4,
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e os vídeos. */
  titleGap: 36,
  /** Largura de cada celular. */
  phoneWidth: 236,
  /** Largura da legenda embaixo de cada celular. */
  captionWidth: 340,
};

export default function AchadosNiel({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Relato da experiência com IA">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <div className="flex items-end justify-between">
          <SlideTitle>
            O que o <span style={{ color: "var(--slide-red)" }}>NIEL</span> viu
          </SlideTitle>
          <div className="flex items-end" style={{ gap: 40, paddingBottom: 4 }}>
            <BigStat value="22" label="rupturas" />
            <BigStat value="9" label="problemas que ninguém mais registrou" red />
          </div>
        </div>

        <div className="flex flex-1 justify-between">
          {clips.map((c) => (
            <figure
              key={c.file}
              className="m-0 flex flex-col items-center"
              style={{ gap: 16, width: LAYOUT.captionWidth }}
            >
              <Phone
                image={`/niel/${c.file}.jpg`}
                video={`/niel/${c.file}.mp4`}
                width={LAYOUT.phoneWidth}
                alt={c.text}
              />
              <figcaption className="flex w-full flex-col" style={{ gap: 8 }}>
                <div className="flex items-center justify-between">
                  <span
                    className="slide-chip"
                    style={{ fontSize: 19, padding: "8px 14px", background: "#fff" }}
                  >
                    {c.task} · {c.h}
                  </span>
                  <FoundBy n={c.foundBy} />
                </div>
                <span className="slide-caption" style={{ fontSize: 21, lineHeight: 1.3 }}>
                  {c.text}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}

function BigStat({ value, label, red = false }: { value: string; label: string; red?: boolean }) {
  return (
    <div className="flex items-baseline" style={{ gap: 12 }}>
      <span
        className="slide-display slide-num"
        style={{
          fontSize: 72,
          fontWeight: 800,
          lineHeight: 1,
          color: red ? "var(--slide-red)" : undefined,
        }}
      >
        {value}
      </span>
      <span className="slide-caption" style={{ color: "#444", maxWidth: 330 }}>
        {label}
      </span>
    </div>
  );
}

/** Quatro quadradinhos: quantos dos 4 avaliadores registraram o mesmo problema. */
function FoundBy({ n }: { n: number }) {
  return (
    <span
      className="inline-flex items-center"
      style={{ gap: 8 }}
      title={`Registrado por ${n} de 4 avaliadores`}
    >
      <span className="inline-flex" style={{ gap: 4 }}>
        {Array.from({ length: 4 }, (_, i) => (
          <span
            key={i}
            style={{
              width: 13,
              height: 13,
              borderRadius: 3,
              background:
                i < n ? (n === 1 ? "var(--slide-red)" : "var(--slide-fg)") : "transparent",
              border: i < n ? "none" : "2px solid var(--slide-muted)",
            }}
          />
        ))}
      </span>
      <span
        className="slide-num"
        style={{ fontSize: 18, fontWeight: 700, color: n === 1 ? "var(--slide-red)" : "#444" }}
      >
        {n === 1 ? "só ele" : `${n} de 4`}
      </span>
    </span>
  );
}
