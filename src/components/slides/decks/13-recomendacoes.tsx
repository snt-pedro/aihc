import { Bot, MessagesSquare, NotebookPen, Route, UsersRound, type LucideIcon } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";

// Cada recomendação é um "Pin" do mural; offsetY desencontra as colunas como no feed do Pinterest.
const pins: {
  icon: LucideIcon;
  title: string;
  imageH: number;
  offsetY: number;
  red?: boolean;
}[] = [
  {
    icon: MessagesSquare,
    title: "Use dados reais para escolher o que avaliar",
    imageH: 260,
    offsetY: 40,
  },
  {
    icon: Route,
    title: "Valide o roteiro na interface real",
    imageH: 330,
    offsetY: 0,
  },
  {
    icon: Bot,
    title: "Trate a IA como mais um avaliador",
    imageH: 290,
    offsetY: 70,
    red: true,
  },
  {
    icon: UsersRound,
    title: "Calibre heurística e severidade em grupo",
    imageH: 340,
    offsetY: 20,
  },
  {
    icon: NotebookPen,
    title: "Registre prompts e decisões desde o início",
    imageH: 270,
    offsetY: 56,
  },
];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o mural. */
  titleGap: 56,
  /** Espaço entre os Pins. */
  pinsGap: 24,
  /** Tamanho do ícone dentro da "imagem" do Pin. */
  iconSize: 110,
};

export default function Recomendacoes({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Lições aprendidas">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>Recomendações</SlideTitle>

        <div className="flex flex-1 items-start" style={{ gap: LAYOUT.pinsGap }}>
          {pins.map((p, i) => (
            <div
              key={p.title}
              className="flex flex-1 flex-col"
              style={{ gap: 14, marginTop: p.offsetY }}
            >
              <div
                className="relative flex items-center justify-center"
                style={{
                  height: p.imageH,
                  borderRadius: 32,
                  background: p.red ? "var(--slide-red)" : "var(--slide-soft)",
                  color: p.red ? "#fff" : "var(--slide-fg)",
                }}
              >
                <p.icon size={LAYOUT.iconSize} strokeWidth={1.6} />
                <span
                  className="slide-num absolute"
                  style={{
                    left: 22,
                    top: 18,
                    fontSize: 28,
                    fontWeight: 800,
                    color: p.red ? "rgba(255,255,255,0.7)" : "var(--slide-muted)",
                  }}
                >
                  {i + 1}
                </span>
              </div>
              <span
                className="slide-body"
                style={{ fontWeight: 800, fontSize: 32, lineHeight: 1.2, padding: "0 6px" }}
              >
                {p.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
