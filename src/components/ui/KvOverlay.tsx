import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { css, cx } from "../../../styled-system/css";

interface KvOverlayProps {
  visible: boolean;
}

export function KvOverlay({ visible }: KvOverlayProps) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById("overlay-root"));
  }, []);

  if (!root) return null;

  return createPortal(
    <div
      className={cx(
        `${visible ? "is-visible" : "is-hidden"}`,
        css({
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          width: "100vw",
          height: "100vh",
          background: "#bb1c35",
          opacity: 1,
          transition: "opacity 600ms ease",
          pointerEvents: "none",
          willChange: "opacity",
          display: "grid",
          placeItems: "center",
          "&.is-hidden": {
            opacity: 0,
          },
        })
      )}
      aria-hidden={!visible}
    >
      <img
        className={css({
          maxWidth: "90%",
          height: "95vh",
          objectFit: "contain",
          display: "block",
        })}
        src={`${import.meta.env.BASE_URL}/KV_img.png`}
        loading="eager"
        decoding="async"
      />
    </div>,
    root
  );
}
