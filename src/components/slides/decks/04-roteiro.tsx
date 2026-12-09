import { ArrowRight, Sparkles, Star } from "lucide-react";
import { SlideLayout, SlideTitle, type SlideProps } from "../SlideLayout";
import { personas, tarefas, type Persona } from "@/lib/dados";

const taskParts = ["preparação", "cenário", "critério de sucesso", "caminho esperado"];

// Ajustes de layout (px do slide 1920×1080).
const LAYOUT = {
  /** Distância entre o título e o conteúdo. */
  titleGap: 56,
  /** Tamanho de cada "comentário" da grade de 30. */
  reviewW: 66,
  reviewH: 50,
  reviewGap: 12,
  /** Largura da coluna da seta "IA classifica". */
  arrowColumn: 250,
  /** Espaço interno dos cartões das tarefas. */
  taskPadding: "20px 24px",
  /** Espaço entre os cartões das tarefas. */
  tasksGap: 14,
  /** Diâmetro do avatar das personas. */
  avatarSize: 46,
};

export default function Roteiro({ index, total }: SlideProps) {
  return (
    <SlideLayout index={index} total={total} kicker="Estudo de caso">
      <div className="flex flex-1 flex-col" style={{ gap: LAYOUT.titleGap }}>
        <SlideTitle>
          De <span style={{ color: "var(--slide-red)" }}>30 queixas</span> a 6 tarefas
        </SlideTitle>

        <div className="flex flex-1 items-start">
          {/* 30 comentários negativos */}
          <div className="flex flex-col" style={{ gap: 18 }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)", fontSize: 20 }}>
              Comentários negativos · Play Store
            </span>
            <div
              className="grid"
              style={{
                gridTemplateColumns: `repeat(6, ${LAYOUT.reviewW}px)`,
                gap: LAYOUT.reviewGap,
              }}
            >
              {Array.from({ length: 30 }, (_, i) => (
                <ReviewCard key={i} />
              ))}
            </div>
            <span
              className="slide-kicker"
              style={{ color: "var(--slide-muted)", fontSize: 20, marginTop: 12 }}
            >
              Personas do projeto de UX (QXD0211)
            </span>
            <div className="flex flex-col" style={{ gap: 12, marginTop: 8 }}>
              {personas.map((p) => (
                <div key={p.nome} className="flex items-center" style={{ gap: 14 }}>
                  <Avatar name={p.nome} size={LAYOUT.avatarSize} />
                  <span className="slide-caption">
                    <b>{p.nome}</b> <span style={{ color: "#444" }}>{p.descricao}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* IA classifica */}
          <div
            className="flex flex-col items-center"
            style={{ width: LAYOUT.arrowColumn, gap: 14, paddingTop: 150 }}
          >
            <span
              className="slide-chip slide-chip-red inline-flex items-center"
              style={{ gap: 10, fontSize: 22, padding: "12px 20px" }}
            >
              <Sparkles size={22} />
              IA classifica
            </span>
            <ArrowRight size={56} color="var(--slide-red)" strokeWidth={2.4} />
            <span
              className="slide-caption text-center"
              style={{ color: "var(--slide-muted)", fontSize: 20 }}
            >
              os problemas mais relatados viram tarefas
            </span>
          </div>

          {/* 6 tarefas */}
          <div className="flex flex-1 flex-col" style={{ gap: 18 }}>
            <span className="slide-kicker" style={{ color: "var(--slide-muted)", fontSize: 20 }}>
              Roteiro do teste
            </span>
            <div className="grid grid-cols-2" style={{ gap: LAYOUT.tasksGap }}>
              {tarefas.map((t) => (
                <div
                  key={t.id}
                  className="slide-pin flex flex-col"
                  style={{ padding: LAYOUT.taskPadding, gap: 8, borderRadius: 26 }}
                >
                  <div className="flex items-center" style={{ gap: 14 }}>
                    <span
                      className="slide-chip slide-chip-red"
                      style={{ fontSize: 20, padding: "8px 14px" }}
                    >
                      {t.id}
                    </span>
                    <span
                      className="flex-1"
                      style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.2 }}
                    >
                      {t.nome}
                    </span>
                    <div className="flex">
                      {t.personas.map((p, i) => (
                        <span key={p} style={{ marginLeft: i === 0 ? 0 : -8 }}>
                          <Avatar name={p} size={40} />
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="slide-caption" style={{ fontSize: 21, color: "#555" }}>
                    {t.criterio}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center" style={{ gap: 10, marginTop: 6 }}>
              <span className="slide-caption" style={{ color: "var(--slide-muted)", fontSize: 21 }}>
                Cada tarefa tem
              </span>
              {taskParts.map((p) => (
                <span
                  key={p}
                  className="slide-chip"
                  style={{ fontSize: 20, padding: "10px 18px", background: "#fff" }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}

/** Comentário de 1 estrela, desenhado como um cartão com linhas de texto. */
function ReviewCard() {
  return (
    <div
      className="flex flex-col"
      style={{
        width: LAYOUT.reviewW,
        height: LAYOUT.reviewH,
        padding: "8px 9px",
        gap: 6,
        borderRadius: 12,
        background: "#fff",
        boxShadow: "0 1px 0 var(--slide-line)",
      }}
    >
      <Star size={12} fill="var(--slide-red)" color="var(--slide-red)" />
      <span style={{ height: 5, width: "90%", borderRadius: 3, background: "var(--slide-line)" }} />
      <span style={{ height: 5, width: "55%", borderRadius: 3, background: "var(--slide-line)" }} />
    </div>
  );
}

/** Círculo com a inicial da persona. */
function Avatar({ name, size }: { name: Persona; size: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      title={name}
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: "var(--slide-fg)",
        color: "var(--slide-bg)",
        fontSize: size * 0.46,
        fontWeight: 800,
        border: "3px solid var(--slide-soft)",
      }}
    >
      {name[0]}
    </span>
  );
}
