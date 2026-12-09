import { SlideLayout, type SlideProps } from "../SlideLayout";

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Tamanho da fonte do título. */
  titleSize: 132,
  /** Espaço entre o subtítulo pequeno, o título e a linha fina. */
  titleGap: 32,
  /** Recuo do bloco de texto a partir do topo. */
  textTop: 20,
  /** Largura máxima da linha fina abaixo do título. */
  subtitleWidth: 860,
  /** Espaço entre a coluna de texto e a da logo. */
  columnsGap: 80,
  /** Largura relativa da coluna da logo (a de texto vale 1). */
  logoColumn: 0.45,
  /** Tamanho máximo da logo. */
  logoSize: 1560,
  /** Deslocamento horizontal da logo: negativo = esquerda, positivo = direita. */
  logoOffsetX: -420,
  /** Deslocamento vertical da logo: negativo = sobe, positivo = desce. */
  logoOffsetY: 20,
};

const team = [
  "Pedro Emanuel Santana",
  "Julio Mateus Morais",
  "Francisco Jardel Silva Magalhaes",
  "Antonio Avelino da Silva",
];

export default function Capa({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} bare>
      <div className="flex flex-1 items-stretch justify-between" style={{ gap: LAYOUT.columnsGap }}>
        <div
          className="flex flex-1 flex-col justify-between"
          style={{ paddingTop: LAYOUT.textTop }}
        >
          <div className="flex flex-col" style={{ gap: LAYOUT.titleGap }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)" }}>
              Avaliação de IHC com apoio de IA
            </span>
            <h1
              className="slide-display slide-title-lg"
              style={{
                fontWeight: 800,
                fontSize: LAYOUT.titleSize,
                lineHeight: 1.02,
                whiteSpace: "nowrap",
              }}
            >
              Até onde a
              <br />
              <span style={{ color: "var(--slide-red)" }}>IA</span> ajuda?
            </h1>
            <p
              className="slide-body-lg m-0"
              style={{ color: "#444", maxWidth: LAYOUT.subtitleWidth }}
            >
              Relato de uma avaliação de usabilidade do Pinterest com apoio de IA generativa
            </p>
          </div>

          <div className="flex flex-col" style={{ gap: 18 }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)" }}>
              Squad: Amigos do Nielsen · UFC Quixadá
            </span>
            <div className="flex flex-col" style={{ gap: 6 }}>
              {team.map((name) => (
                <span key={name} className="slide-body" style={{ fontWeight: 600 }}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center" style={{ flex: LAYOUT.logoColumn }}>
          <img
            src="/pinterest.png"
            alt="Pinterest"
            style={{
              maxWidth: LAYOUT.logoSize,
              maxHeight: LAYOUT.logoSize,
              objectFit: "contain",
              transform: `translate(${LAYOUT.logoOffsetX}px, ${LAYOUT.logoOffsetY}px)`,
            }}
          />
        </div>
      </div>
    </SlideLayout>
  );
}
