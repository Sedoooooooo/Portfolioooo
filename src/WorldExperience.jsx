import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import ExperienceWorld from './ExperienceWorld.jsx'
import { terrainHeight } from './worldTerrain.js'

export default function WorldExperience({ theme, ...worldProps }) {
  return (
    <Canvas
      className="world-canvas"
      camera={{ position: [0, terrainHeight(0, 5.5) + 1.7, 5.5], fov: 64 }}
      dpr={[1, 1.5]}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      fallback={<div className="webgl-fallback">This browser cannot display the 3D exploration. Use the section links above to view the portfolio.</div>}
      onCreated={() => requestAnimationFrame(() => worldProps.onReady())}
    >
      <ExperienceWorld theme={theme} {...worldProps} />
    </Canvas>
  )
}
