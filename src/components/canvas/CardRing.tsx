import type { ThreeElements } from '@react-three/fiber'
import { SingleCard } from './SingleCard'
import type { ProcessedWork } from '../../hooks/useWorks'

type GroupProps = ThreeElements['group']

interface CardRingProps extends Omit<GroupProps, 'ref'> {
  items: ProcessedWork[]
  onActivate: (index: number) => void
  onDeactivate: (index: number | null) => void
  hoveredIndex: number | null
  onClick?: () => void // 追加: クリックイベントを受け取る
}

export function CardRing({
  items,
  onActivate,
  onDeactivate,
  hoveredIndex,
  onClick,
  ...props
}: CardRingProps) {
  const TOTAL_ROTATION = 1.49 // ホバーのタイミングを合わせるため微調整している
  const SPIRAL_HEIGHT = 7.95
  const amount = items.length
  const radius = 5

  return (
    <group {...props}>
      {items.map((work, i) => {
        const angle = Math.PI/8 + (i / amount) * (Math.PI * 2) * TOTAL_ROTATION //最後に掛ける数字が螺旋の巻く回数
        const height = -(i / amount) * SPIRAL_HEIGHT - 0.3  //-10.5~-0.5の高さに配置
        
        return (
          <SingleCard
            key={work.studentId}
            studentId={work.studentId}
            position={[Math.sin(angle) * radius, height, Math.cos(angle) * radius]}
            rotation={[0, angle, 0]}
            aspectRatio={work.aspectRatio}
            url={work.resolvedThumbnailUrl}
            // アクティブなカードが変わったかどうかを判定し、変わったら親コンポーネントに伝える
            onActiveStateChange={(isActive) => {
              if (isActive) {
                onActivate(i)
              }else{
                if (hoveredIndex === i) {
                  onDeactivate(null)
                }
              }
            }}
            onClick={onClick}
          />
        )
      })}
    </group>
  )
}