import { css, cx } from "../../../styled-system/css";
import type { ProcessedWork } from "../../hooks/useWorks";

interface HoveredWorkPanelProps {
  work: ProcessedWork | null;
}

export function HoveredWorkPanel({ work }: HoveredWorkPanelProps) {
  if (!work) return;

  return (
    <div
      className={cx(
        work ? " is-visible" : "",
        css({
          position: "fixed",
          left: "50%",
          bottom: "2rem",
          transform: "translateX(-50%)",
          minWidth: "320px",
          maxWidth: "min(90vw, 640px)",
          width: "full",
          padding: "0 1rem",
          color: "#fff",
          pointerEvents: "none",
          opacity: 0,
          transition: "opacity 220ms ease",
          "&.is-visible": {
            opacity: 1,
          },
        })
      )}
    >
      <div
        className={css({
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "0.35rem",
          gap: 4,
        })}
      >
        <p
          className={css({
            fontSize: 32,
            fontWeight: 600,
            letterSpacing: "0.06em",
          })}
        >
          {work.title}
        </p>
        <p
          className={css({
            marginLeft: "auto",
            fontSize: "0.95rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            opacity: 0.85,
            flexShrink: 0,
          })}
        >
          {work.author}
        </p>
      </div>
      <p
        className={css({
          margin: 0,
          fontSize: "1rem",
          lineHeight: 1.65,
          maxWidth: "48ch",
          opacity: 0.9,
        })}
      >
        {work.shortDescription}
      </p>
    </div>
  );
}
