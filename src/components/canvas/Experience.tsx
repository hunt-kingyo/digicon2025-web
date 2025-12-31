import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import type { ThreeElements } from '@react-three/fiber';
import { Text, useScroll } from '@react-three/drei';
import { easing } from 'maath'
import * as THREE from 'three';
import { CardRing } from './CardRing';
import { useWorks, type ProcessedWork } from '../../hooks/useWorks';

type GroupProps = ThreeElements['group']
interface ExperienceProps extends Omit<GroupProps, 'ref'> {
  onHoverChange?: (work: ProcessedWork | null) => void
  onWorkClick?: () => void
}

//ページ全体の回転数
const TOTAL_ROTATION = 1.5 // タイトル分だけ増やした
//螺旋の高さ
const SPIRAL_HEIGHT = 8.0

export function Experience({ onHoverChange, onWorkClick, ...props }:ExperienceProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const scroll = useScroll()
  const [hovered, setHovered] = useState<number | null>(null)

  // astroで処理した画像を読み込む
  const sortedWorks = useWorks()

  useFrame((state, delta) => {
    if(!groupRef.current) return
    
    // スクロールに応じてy軸を中心に回転させる
    groupRef.current.rotation.y = -scroll.offset * (Math.PI * 2.0) * TOTAL_ROTATION
    // スクロールに応じてy軸方向に移動させる
    groupRef.current.position.y = scroll.offset * SPIRAL_HEIGHT
    
    const aspect = state.size.width / state.size.height

    const BASE_Z = 6.5
    let targetZ = BASE_Z 
    // aspectが1未満（縦長）の場合、比率の逆数の0.4乗で割る
    if (aspect < 1){
      targetZ = BASE_Z / aspect ** 0.4
    }
    

    easing.damp3(
      state.camera.position,
      [0, 0, targetZ],
      0.3,
      delta
    )
    state.camera.lookAt(0, 0, 0)
  })

  // ホバー中の作品データを取得（詳細表示用）
  const activeWork = hovered !== null ? sortedWorks[hovered] : null

  useEffect(() => {
    onHoverChange?.(activeWork ?? null)
  }, [activeWork, onHoverChange])

  return (
    <>
      <group ref={groupRef} {...props}>
        {/* ソート済みのデータをCardRingに渡す */}
        <CardRing 
          items={sortedWorks}
          onActivate={setHovered} 
          onDeactivate={setHovered} 
          hoveredIndex={hovered}
          onClick={onWorkClick}
          />
      </group>
    </>
  )
}