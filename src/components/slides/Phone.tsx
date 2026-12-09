import { useEffect, useState, type CSSProperties } from "react";

/** Área destacada sobre a tela, em % da largura e da altura da tela. */
export type Mark = {
  top: number;
  left: number;
  width: number;
  height: number;
  /** Contorno tracejado (para "aqui não há nada"). */
  dashed?: boolean;
  /** Etiqueta no canto da área. */
  label?: string;
};

/** Proporção das telas gravadas pelo NIEL (360×800 nos vídeos, 540×1200 nas capturas). */
const SCREEN_RATIO = 800 / 360;

type Props = {
  /** Captura ou miniatura. Com vídeo, vira o pôster e é o que sai no PDF. */
  image: string;
  /** Trecho .mp4: toca em loop, sem som. */
  video?: string;
  /** Largura do celular em px do slide; a altura acompanha a proporção da tela. */
  width: number;
  /** Retângulos vermelhos sobre a tela. */
  marks?: Mark[];
  alt: string;
};

/** Celular com uma captura ou um trecho de vídeo do NIEL na tela. */
export function Phone({ image, video, width, marks = [], alt }: Props) {
  const isPrint = useIsPrint();
  const bezel = Math.max(6, Math.round(width * 0.04));
  const screenW = width - bezel * 2;
  const screenH = Math.round(screenW * SCREEN_RATIO);

  return (
    <div
      style={{
        width,
        padding: bezel,
        borderRadius: Math.round(width * 0.15),
        background: "#141414",
        boxShadow: "0 28px 50px -28px rgba(17, 17, 17, 0.55)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "relative",
          width: screenW,
          height: screenH,
          borderRadius: Math.round(width * 0.11),
          overflow: "hidden",
          background: "#fff",
        }}
      >
        {video && !isPrint ? (
          <video
            src={video}
            poster={image}
            autoPlay
            muted
            loop
            playsInline
            aria-label={alt}
            style={fill}
          />
        ) : (
          <img src={image} alt={alt} style={fill} />
        )}
        {marks.map((m, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              top: `${m.top}%`,
              left: `${m.left}%`,
              width: `${m.width}%`,
              height: `${m.height}%`,
              border: `4px ${m.dashed ? "dashed" : "solid"} var(--slide-red)`,
              borderRadius: 10,
              boxShadow: m.dashed ? undefined : "0 0 0 6px rgba(189, 8, 28, 0.18)",
            }}
          >
            {m.label && (
              <span
                style={{
                  position: "absolute",
                  left: 6,
                  bottom: 6,
                  padding: "4px 10px",
                  borderRadius: 999,
                  background: "var(--slide-red)",
                  color: "#fff",
                  fontSize: 15,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                {m.label}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

const fill: CSSProperties = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

/** true na página de impressão (?print=true), onde o vídeo dá lugar à imagem. */
function useIsPrint() {
  const [isPrint, setIsPrint] = useState(false);
  useEffect(() => {
    setIsPrint(new URLSearchParams(window.location.search).get("print") === "true");
  }, []);
  return isPrint;
}
