import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { easing } from "maath";
import { FbxItem } from "./FbxItem";
import { CurvedImage } from "./CurvedImage";
import { useCursor } from "@react-three/drei";

type GroupProps = ThreeElements["group"];

interface SingleCardProps extends Omit<GroupProps, "ref"> {
  studentId: number;
  url: string;
  aspectRatio: number;
  onActiveStateChange?: (isActive: boolean) => void;
  onClick?: () => void // 追加
}

export function SingleCard({
  studentId,
  url,
  aspectRatio,
  onActiveStateChange,
  onClick,
  ...props
}: SingleCardProps) {
  const THRESHOLD = 0.15; // アクティブ判定のしきい値(カードの枚数により変えるべき)
  const ANCHOR_POINT = new THREE.Vector3(0, 0, 6.5);
  const FOG_FAR = 3.0; // 霧によってオブジェクトが隠れる距離
  const MARGIN = 3.5;
  const CULL_DISTANCE_SQ = (FOG_FAR + MARGIN) ** 2;

  const groupRef = useRef<THREE.Group>(null!);
  const scaleY = 1;
  const scaleX = scaleY * aspectRatio;
  const worldPos = useMemo(() => new THREE.Vector3(), []);
  const isHoveredRef = useRef(false);
  const [pointer, setPointer] = useState(false);
  useCursor(pointer, 'pointer')
  const { fbxPosition, fbxRotation } = useMemo(() => {
    return {
      fbxPosition: new THREE.Vector3(
        0.5 /*+ Math.random() * 0.1*/,
        0.2 /*+ Math.random() * 0.2*/,
        0.1
      ),
      fbxRotation: new THREE.Euler(
        (Math.random() * Math.PI) / 8 - Math.PI / 16,
        (Math.random() * Math.PI) / 8 - Math.PI / 16,
        (Math.random() * Math.PI) / 8 - Math.PI / 16
      ),
    };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.getWorldPosition(worldPos);

    // 描画負荷軽減のため、霧によって隠れた部分は描画しない
    const currentY = worldPos.y;
    const isVisible = currentY > -0.6 && currentY < 0.6;
    if (groupRef.current.visible !== isVisible) {
      groupRef.current.visible = isVisible;
    }

    if (!isVisible) return;

    const isHovered = worldPos.y > -THRESHOLD && worldPos.y < THRESHOLD;
    const f = isHovered ? 1.4 : 1;
    easing.damp3(groupRef.current.scale, [f, f, 1], 0.15, delta);
    // ホバーするカードが変わったときのみ親コンポーネントへ通知
    if (isHovered !== isHoveredRef.current) {
      isHoveredRef.current = isHovered;
      if (onActiveStateChange) {
        onActiveStateChange(isHovered);
      }
    }
  });

  return (
    <group
      ref={groupRef}
      {...props}
      onClick={(e) => {
        e.stopPropagation() // 裏側のオブジェクトへの貫通を防ぐ
        
        // ガード処理: ホバー中(active)のみクリックを親に通知する
        if (isHoveredRef.current && onClick) {
          onClick()
        }
      }}
      onPointerOver={(e) => {
        if(isHoveredRef.current){
          setPointer(true);
        }}
      }
      onPointerOut={(e) =>{
        setPointer(false);
      }}
    >
      <CurvedImage url={url} curveAmount={0.3} scale={[scaleX, scaleY, 1]} />
      <FbxItem
        fbxName={
          `${import.meta.env.BASE_URL}/models/${studentId}.fbx`
        }
        position={fbxPosition}
        rotation={fbxRotation}
      /> 
    </group>
  );
}
