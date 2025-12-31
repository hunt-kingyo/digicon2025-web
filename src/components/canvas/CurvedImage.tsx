import React, { useMemo, forwardRef } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

// --------------------------------------------------------
// シェーダー定義
// --------------------------------------------------------
const VertexShader = `
  varying vec2 vUv;
  uniform float uCurve;

  // Fog用の変数を定義するThree.jsのチャンク
  #include <fog_pars_vertex>

  void main() {
    vUv = uv;
    vec3 pos = position;

    // UV座標を -1.0 ~ 1.0 に正規化（中心を原点(0,0)にするため）
    vec2 centeredUv = uv * 2.0 - 1.0;
    
    // 中心からの距離の二乗を計算
    float distSq = dot(centeredUv, centeredUv);

    // 中心から離れるほどZ座標を奥（マイナス）へ移動させる
    pos.z = -distSq * uCurve * 0.12;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vec4 mvPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * mvPosition;

    // Fogの深度計算（固定点基準）
    vFogDepth = distance(worldPosition.xyz, vec3(0.0, 0.0, 5.0));
  }
`

const FragmentShader = `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  varying vec2 vUv;

  // Fog用のパラメータを受け取るチャンク
  #include <fog_pars_fragment>

  void main() {
    vec4 color = texture2D(uTexture, vUv);
    gl_FragColor = vec4(color.rgb, color.a * uOpacity);
    #include <fog_fragment>
  }
`

// --------------------------------------------------------
// CurvedImage コンポーネント
// --------------------------------------------------------
type CurvedImageProps = {
  url: string
  curveAmount?: number // 湾曲の強さ
  opacity?: number
  scale?: [number, number, number]
}

export const CurvedImage = forwardRef<THREE.Mesh, CurvedImageProps>(({ url, curveAmount = 0.3, opacity = 1, scale = [4.0/3.0, 1, 1] }, ref) => {
  const texture = useTexture(url)

  const uniforms = useMemo(
    () => ({
      //Fogに必要なuniform変数（fogColor, fogNear, fogFarなど）を初期定義に取り込む
      ...THREE.UniformsLib.fog,
      uTexture: { value: texture },
      uCurve: { value: curveAmount },
      uOpacity: { value: opacity }
    }),
    [texture, curveAmount, opacity]
  )

  return (
    <mesh ref={ref} scale={scale}>
      <planeGeometry args={[1, 1, 32, 32]} /> {/* width, heightは上のコンポーネントで指定する */}
      <shaderMaterial
        vertexShader={VertexShader}
        fragmentShader={FragmentShader}
        uniforms={uniforms}
        transparent={true}
        side={THREE.DoubleSide}
        fog={true}
      />
    </mesh>
  )
})