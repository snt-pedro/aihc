import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { CountdownTimer } from "./CountdownTimer";

type Props = {
  children: ReactNode;
  index: number;
  total: number;
  kicker?: string;
  /** Esconde cabeçalho e rodapé (capa e encerramento). */
  bare?: boolean;
};

export type SlideProps = { index: number; total: number };

export function SlideLayout({ children, index, total, kicker, bare = false }: Props) {
  return (
    <div className="slide-content">
      {/* header */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-between"
        style={{ padding: "56px 96px 0 96px" }}
      >
        <div className="flex items-center" style={{ gap: 18 }}>
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: 999,
              background: "var(--slide-red)",
              display: bare ? "none" : "block",
            }}
          />
          {!bare && (
            <span className="slide-kicker" style={{ color: "var(--slide-fg)" }}>
              {kicker}
            </span>
          )}
        </div>
        <div className="slide-page slide-num flex items-center" style={{ gap: 24 }}>
          <span style={{ color: "var(--slide-muted)" }}>
            {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <CountdownTimer className="slide-page slide-num" />
        </div>
      </div>

      {/* body */}
      <div className="absolute inset-0 flex flex-col" style={{ padding: "150px 96px 110px 96px" }}>
        {children}
      </div>

      {/* footer */}
      {!bare && (
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center justify-between"
          style={{ padding: "0 96px 48px 96px", color: "var(--slide-muted)" }}
        >
          <span className="slide-footer">Avaliação de usabilidade do Pinterest com IA</span>
          <span className="slide-footer">Avaliação da IHC · UFC Quixadá</span>
        </div>
      )}
    </div>
  );
}

/** Título padrão dos slides internos. */
export function SlideTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="slide-display slide-title" style={{ fontWeight: 800 }}>
      {children}
    </h2>
  );
}

/** Caixa tracejada amarela para um trecho que o artigo ainda deixa em aberto. */
export function TodoBox({ children }: { children: ReactNode }) {
  return (
    <div
      className="slide-caption"
      style={{
        border: "2px dashed var(--slide-amber)",
        background: "#fff4d6",
        color: "var(--slide-amber)",
        borderRadius: 20,
        padding: "14px 20px",
        fontWeight: 600,
      }}
    >
      A preencher: {children}
    </div>
  );
}

/** Ícone redondo de veredito: acertou (✓) ou errou (✗). */
export function Verdict({ ok, size = 44 }: { ok: boolean; size?: number }) {
  const Icon = ok ? Check : X;
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        background: ok ? "var(--slide-fg)" : "var(--slide-red)",
        color: "#fff",
      }}
    >
      <Icon size={size * 0.6} strokeWidth={3} />
    </span>
  );
}
