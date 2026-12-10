import { SlideLayout, type SlideProps } from "../SlideLayout";

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Tamanho da fonte do título. */
  titleSize: 84,
  /** Largura da coluna de texto (título, squad e nomes). */
  textWidth: 980,
  /** Espaço entre o subtítulo pequeno e o título. */
  titleGap: 32,
  /** Recuo do bloco de texto a partir do topo. */
  textTop: 20,
  /** Tamanho da imagem da logo (o PNG tem margem transparente; o círculo ocupa ~54%). */
  logoSize: 1290,
  /** Distância da imagem até a borda direita do slide (negativo = a margem sai da tela). */
  logoRight: -205,
  /** Deslocamento vertical da logo: negativo = sobe, positivo = desce. */
  logoOffsetY: 30,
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
      <img
        src="/pinterest.png"
        alt="Pinterest"
        style={{
          position: "absolute",
          width: LAYOUT.logoSize,
          height: LAYOUT.logoSize,
          right: LAYOUT.logoRight,
          top: "50%",
          objectFit: "contain",
          transform: `translateY(calc(-50% + ${LAYOUT.logoOffsetY}px))`,
        }}
      />

      <div
        className="relative flex flex-1 flex-col justify-between"
        style={{ width: LAYOUT.textWidth, paddingTop: LAYOUT.textTop }}
      >
        <div className="flex flex-col" style={{ gap: LAYOUT.titleGap }}>
          <span className="slide-kicker" style={{ color: "var(--slide-muted)" }}>
            Avaliação da Interação Humano-Computador
          </span>
          <h1
            className="slide-display slide-title-lg"
            style={{ fontWeight: 800, fontSize: LAYOUT.titleSize, lineHeight: 1.06 }}
          >
            Relato de uma avaliação de usabilidade do Pinterest com apoio de{" "}
            <span style={{ color: "var(--slide-red)", whiteSpace: "nowrap" }}>IA generativa</span>
          </h1>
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
    </SlideLayout>
  );
}
