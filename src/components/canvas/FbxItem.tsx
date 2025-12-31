import { useFBX } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import { useMemo, useLayoutEffect } from "react";
import * as THREE from 'three';

type GroupProps = ThreeElements['group']

interface FbxItemProps extends Omit<GroupProps, 'ref'> {
    fbxName: string
}

export function FbxItem({fbxName, ...props}:FbxItemProps) {
    const fbx = useFBX(fbxName)
    //同じモデルを使うことになったときのために念の為コピー
    const copiedFbx = useMemo(() => fbx.clone(), [fbx])

    // マウント時にマテリアルのシェーダーを書き換える
    useLayoutEffect(() => {
        copiedFbx.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            // ちらつき防止のためデフォルトのカリングを無効化
            mesh.frustumCulled = false;
            mesh.rotateX(Math.PI/2)
            // マテリアルが配列の場合と単体の場合に対応
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mesh.geometry.computeVertexNormals()

            mesh.castShadow = true;
            mesh.receiveShadow = true;

            materials.forEach((mat) => {
                if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhongMaterial) {
                    // マテリアルが元々持っている色を自己発光色としてコピー
                    mat.emissive = new THREE.Color().setHex(0xededed)
                    mat.emissiveIntensity = 0;
                    mat.color.setHex(0xffffff);
                }
                // マテリアルがThree.jsの標準的なものか確認
                if (mat instanceof THREE.Material) {
                    mat.onBeforeCompile = (shader) => {
                    // 標準のFog計算部分を検索して置換する
                    // #include <fog_vertex> は通常 "vFogDepth = - mvPosition.z;" に展開される
                    shader.vertexShader = shader.vertexShader.replace(
                        '#include <fog_vertex>',
                        `
                        #include <fog_vertex>

                        vec4 targetViewPos = viewMatrix * vec4(0.0, 0.0, 5.0, 1.0);
                        vFogDepth = distance(mvPosition.xyz, targetViewPos.xyz); // 固定点との距離で上書き
                        `
                    );
                    };
                    // シェーダーの再コンパイルを促すフラグ
                    mat.needsUpdate = true; 
                }
            });
        }
        });
    }, [copiedFbx]);

    return (
    <>

        <primitive object={copiedFbx} scale={1.3 * 0.025} {...props} />
    </>
    )
    
}