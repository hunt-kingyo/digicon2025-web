import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { ProcessedWork } from "../../hooks/useWorks";
import { HoveredWorkPanel } from "./HoveredWorkPanel";
import { HoverRail } from "./HoverRail";
import { WorkDetailModal } from "./WorkDetailModal";
import { css } from "../../../styled-system/css";

interface OverlayHudProps {
  work: ProcessedWork | null;
  isDetailOpen: boolean; // 追加: 詳細モードかどうか
  onCloseDetail: () => void; // 追加: 閉じるための関数
}

export function OverlayHud({
  work,
  isDetailOpen,
  onCloseDetail,
}: OverlayHudProps) {
  const [root, setRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setRoot(document.getElementById("overlay-root"));
  }, []);

  if (!root) return null;

  return createPortal(
    <div
      className={css({
        position: "relative",
        width: "100%",
        height: "100%",
      })}
    >
      <HoveredWorkPanel work={work} />
      <HoverRail work={work} />
      <WorkDetailModal
        work={work}
        isOpen={isDetailOpen}
        onClose={onCloseDetail}
      />
    </div>,
    root
  );
}
