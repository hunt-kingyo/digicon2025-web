// src/App.tsx
import { useRef, useCallback, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ScrollControls, useScroll } from "@react-three/drei";
import { Experience } from "./Experience.tsx";
import type { ProcessedWork } from "../../hooks/useWorks";
import { OverlayHud } from "../ui/OverlayHud";
import { KvOverlay } from "../ui/KvOverlay";
import { css } from "../../../styled-system/css";

function ScrollTopObserver({
  onChange,
}: {
  onChange: (atTop: boolean) => void;
}) {
  const scroll = useScroll();
  const lastAtTopRef = useRef<boolean | null>(null);

  useFrame(() => {
    const atTop = scroll.offset <= 0.001;
    if (lastAtTopRef.current === atTop) return;
    lastAtTopRef.current = atTop;
    onChange(atTop);
  });

  return null;
}

export const App = () => {
  const [hoveredWork, setHoveredWork] = useState<ProcessedWork | null>(null);
  const [atTop, setAtTop] = useState(true);

  // 詳細モーダルの開閉状態
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // ホバー変更のハンドラ
  // モーダルが開いている間はホバーの更新を無視する (Guard Clause)
  const handleHoverChange = useCallback(
    (work: ProcessedWork | null) => {
      if (!isDetailOpen) {
        setHoveredWork(work);
      }
    },
    [isDetailOpen]
  );

  return (
    <div
      className={css({
        position: "relative",
        width: "100%",
        height: "100%",
      })}
    >
      <Canvas
        dpr={[1, 1.5]}
        className={css({
          display: "block",
          width: "100%",
          height: "100%",
        })}
      >
        <color attach="background" args={["#bb1c35"]} />
        <fog attach="fog" args={["#bb1c35", 1, 3]} />
        {/* ページ数を増やしてスクロール量を増やすことで、
        カードがカメラの前に来づらい問題を暫定的に解決している */}
        <ScrollControls pages={10}>
          <ScrollTopObserver onChange={setAtTop} />
          <ambientLight color={'#ededed'} position={[0, 0, 3]}intensity={2} />
          <directionalLight color={'#ededed'} position={[2, 5, 5]} intensity={Math.PI * 1.5} castShadow/>
          <Experience
            position={[0, 0, 0]}
            onHoverChange={handleHoverChange}
            onWorkClick={() => setIsDetailOpen(true)}
          />
        </ScrollControls>
      </Canvas>
      <OverlayHud
        work={hoveredWork}
        isDetailOpen={isDetailOpen}
        onCloseDetail={() => setIsDetailOpen(false)}
      />
      <KvOverlay visible={atTop} />
    </div>
  );
};
