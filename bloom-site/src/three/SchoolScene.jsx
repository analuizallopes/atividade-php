import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { boardTexture, glowTexture, logoTexture, posterTexture, signTexture, stripesTexture, woodTexture } from './textures'

/* ------------------------------------------------------------------
   Trajeto da câmera: fachada → porta → recepção → sala de aula
   (o mesmo parâmetro u ∈ [0,1] controla posição e ponto de olhar)
------------------------------------------------------------------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z)
const POS = new THREE.CatmullRomCurve3([
  V(0, 2.5, 15), V(0, 1.9, 7), V(0, 1.7, 1.4), V(0.2, 1.7, -3.2),
  V(-1.4, 1.7, -7.6), V(-3.1, 1.7, -10.8), V(-2.3, 1.8, -14), V(0, 2.05, -16.8),
], false, 'centripetal')
const LOOK = new THREE.CatmullRomCurve3([
  V(0, 3.4, 0), V(0, 2.4, 0), V(0, 1.8, -5), V(1.1, 2.0, -12),
  V(-2.6, 1.7, -12), V(-3.1, 1.7, -16), V(-0.6, 1.8, -24), V(0, 1.95, -26),
], false, 'centripetal')

export const STEP_AT = [0, 0.2, 0.4, 0.7] // início de cada texto (fachada, porta, recepção, sala)

const C = { navy: '#1B2A5C', rose: '#E0394A', cream: '#F3EEE7', white: '#FAFAF7', wood: '#8A5530', green: '#3F8F4E', violet: '#6D4AFF', sky: '#2E7DD7' }

function Mat({ color, ...p }) {
  return <meshStandardMaterial color={color} flatShading roughness={0.75} metalness={0.02} {...p} />
}
function Box({ p, s, c, r, ...rest }) {
  return (
    <mesh position={p} rotation={r} {...rest}>
      <boxGeometry args={s} />
      {c && <Mat color={c} />}
      {rest.children}
    </mesh>
  )
}

/* ------------------------------ Câmera ------------------------------ */
function Rig({ progress }) {
  const { camera, size } = useThree()
  const s = useRef({ u: progress.current ?? 0 })
  const look = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => {
    const target = THREE.MathUtils.clamp(progress.current ?? 0, 0, 1)
    s.current.u = progress.instant ? target : THREE.MathUtils.damp(s.current.u, target, 5, dt)
    const u = s.current.u
    POS.getPoint(u, camera.position)
    LOOK.getPoint(u, look)
    camera.lookAt(look)
    const portrait = size.width / size.height < 1
    const fov = portrait ? 72 : 55
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix() }
  })
  return null
}

/* --------------------------- Beija-flor 3D --------------------------- */
function Bird3D({ progress }) {
  const g = useRef(), wl = useRef(), wr = useRef()
  const { camera } = useThree()
  const tmp = useMemo(() => ({ fwd: new THREE.Vector3(), right: new THREE.Vector3(), target: new THREE.Vector3(), up: new THREE.Vector3(0, 1, 0) }), [])
  const wingGeo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0); s.lineTo(0.55, 0.32); s.lineTo(0.9, 0.42); s.lineTo(0.5, 0.08); s.lineTo(0.2, -0.04); s.closePath()
    return new THREE.ShapeGeometry(s)
  }, [])
  useFrame((state) => {
    const t = state.clock.elapsedTime
    const flap = Math.sin(t * 55) * 0.9
    if (wl.current) wl.current.rotation.x = flap
    if (wr.current) wr.current.rotation.x = -flap
    camera.getWorldDirection(tmp.fwd)
    tmp.right.crossVectors(tmp.fwd, tmp.up).normalize()
    const u = progress.current ?? 0
    const side = Math.sin(t * 0.7) * 0.9 + (u < 0.15 ? 1.2 : 0)
    tmp.target.copy(camera.position)
      .addScaledVector(tmp.fwd, 3.2 + Math.sin(t * 0.5) * 0.5)
      .addScaledVector(tmp.right, side)
      .add(V(0, 0.35 + Math.sin(t * 1.7) * 0.18, 0))
    if (!g.current.userData.init || progress.instant) { g.current.position.copy(tmp.target); g.current.userData.init = true }
    g.current.position.lerp(tmp.target, 0.04)
    const look = tmp.target.clone().addScaledVector(tmp.right, Math.cos(t * 0.7) > 0 ? 1 : -1)
    g.current.lookAt(look)
  })
  return (
    <group ref={g} scale={0.42}>
      <group rotation={[0, Math.PI / 2, 0]}>
        {/* corpo apontando para -x (bico) */}
        <mesh rotation={[0, 0, Math.PI / 2 - 0.25]}>
          <coneGeometry args={[0.22, 1.1, 6]} />
          <Mat color={C.navy} />
        </mesh>
        <mesh position={[-0.52, 0.22, 0]}>
          <icosahedronGeometry args={[0.24, 0]} />
          <Mat color={C.navy} />
        </mesh>
        <mesh position={[-1.0, 0.16, 0]} rotation={[0, 0, Math.PI / 2 + 0.15]}>
          <coneGeometry args={[0.04, 0.75, 4]} />
          <Mat color="#111" />
        </mesh>
        <mesh position={[-0.52, 0.52, 0]}>
          <coneGeometry args={[0.13, 0.18, 5]} />
          <Mat color="#F2B632" emissive="#F2B632" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.6, -0.18, 0]} rotation={[0, 0, -Math.PI / 2 - 0.4]}>
          <coneGeometry args={[0.16, 0.5, 4]} />
          <Mat color={C.rose} />
        </mesh>
        <group ref={wl} position={[-0.1, 0.12, 0.05]}>
          <mesh geometry={wingGeo} rotation={[Math.PI / 2, 0, -0.3]}><Mat color={C.rose} side={THREE.DoubleSide} /></mesh>
        </group>
        <group ref={wr} position={[-0.1, 0.12, -0.05]}>
          <mesh geometry={wingGeo} rotation={[-Math.PI / 2, 0, -0.3]}><Mat color={C.navy} side={THREE.DoubleSide} /></mesh>
        </group>
      </group>
    </group>
  )
}

/* ------------------------------ Plantas ------------------------------ */
function Plant({ p, s = 1, pot = '#E9E4DC' }) {
  const leaves = useMemo(() => Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2
    return [Math.cos(a) * 0.28, 0.9 + (i % 3) * 0.28, Math.sin(a) * 0.28]
  }), [])
  return (
    <group position={p} scale={s}>
      <mesh position={[0, 0.35, 0]}><cylinderGeometry args={[0.3, 0.22, 0.7, 8]} /><Mat color={pot} /></mesh>
      {leaves.map((l, i) => (
        <mesh key={i} position={l} rotation={[i, i * 2, 0]}><icosahedronGeometry args={[0.3, 0]} /><Mat color={i % 2 ? C.green : '#2F7A3F'} /></mesh>
      ))}
    </group>
  )
}

/* ------------------------------ Fachada ------------------------------ */
function Facade({ tex, progress }) {
  const dl = useRef(), dr = useRef()
  useFrame(() => {
    const u = progress.current ?? 0
    const k = THREE.MathUtils.smoothstep(u, 0.1, 0.24)
    if (dl.current) dl.current.position.x = -0.6 - k * 1.1
    if (dr.current) dr.current.position.x = 0.6 + k * 1.1
  })
  return (
    <group>
      {/* calçada e rua */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 12]}><planeGeometry args={[80, 24]} /><Mat color="#D9D4CC" /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 21]}><planeGeometry args={[80, 8]} /><Mat color="#5B6170" /></mesh>
      {[-12, -6, 0, 6, 12].map((x) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.02, 21]}><planeGeometry args={[2, 0.2]} /><Mat color="#fff" /></mesh>)}

      {/* paredes da fachada (vão da porta: x ±1.3, y 0–3.2) */}
      <Box p={[-4.65, 4, 0]} s={[6.7, 8, 0.4]} c={C.white} />
      <Box p={[4.65, 4, 0]} s={[6.7, 8, 0.4]} c={C.white} />
      <Box p={[0, 5.6, 0]} s={[2.6, 4.8, 0.4]} c={C.white} />
      {/* revestimento de madeira à esquerda */}
      <mesh position={[-4.6, 3, 0.22]}><planeGeometry args={[5.4, 6]} /><meshStandardMaterial map={tex.wood} roughness={0.8} /></mesh>
      {/* vitrine à direita */}
      <mesh position={[4.4, 2.1, 0.22]}><planeGeometry args={[5, 3.2]} /><meshStandardMaterial color="#9CC3F0" roughness={0.1} metalness={0.3} emissive="#ffd9a0" emissiveIntensity={0.25} /></mesh>
      {[2.4, 4.4, 6.4].map((x) => <Box key={x} p={[x, 2.1, 0.25]} s={[0.08, 3.2, 0.06]} c={C.navy} />)}
      {/* marquise azul + letreiro */}
      <Box p={[0, 3.55, 0.9]} s={[9, 0.3, 1.6]} c={C.navy} />
      <mesh position={[0, 3.55, 1.71]}><planeGeometry args={[8.6, 0.28]} /><meshBasicMaterial map={tex.sign} toneMapped={false} /></mesh>
      {/* faixa listrada */}
      <mesh position={[-1.55, 1.6, 0.21]}><planeGeometry args={[0.45, 3.2]} /><meshStandardMaterial map={tex.stripes} /></mesh>
      <mesh position={[1.55, 1.6, 0.21]}><planeGeometry args={[0.45, 3.2]} /><meshStandardMaterial map={tex.stripes} /></mesh>
      {/* selo gigante */}
      <mesh position={[0, 5.9, 0.4]}><planeGeometry args={[4.4, 4.4]} /><meshBasicMaterial map={tex.glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <mesh position={[0, 5.9, 0.42]}><circleGeometry args={[1.55, 48]} /><meshBasicMaterial map={tex.logo} toneMapped={false} /></mesh>
      {/* portas de vidro deslizantes */}
      <group ref={dl} position={[-0.6, 1.6, 0.05]}>
        <mesh><boxGeometry args={[1.2, 3.2, 0.06]} /><meshStandardMaterial color="#BFE0FF" transparent opacity={0.35} roughness={0.05} /></mesh>
        <Box p={[0.3, 0, 0.05]} s={[0.05, 0.8, 0.05]} c="#ccc" />
      </group>
      <group ref={dr} position={[0.6, 1.6, 0.05]}>
        <mesh><boxGeometry args={[1.2, 3.2, 0.06]} /><meshStandardMaterial color="#BFE0FF" transparent opacity={0.35} roughness={0.05} /></mesh>
        <Box p={[-0.3, 0, 0.05]} s={[0.05, 0.8, 0.05]} c="#ccc" />
      </group>
      <Plant p={[-2.4, 0, 1.2]} s={1.1} pot={C.navy} />
      <Plant p={[2.4, 0, 1.2]} s={1.1} pot={C.navy} />
      {/* tapete de boas-vindas */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 1.4]}><planeGeometry args={[2.2, 1.2]} /><Mat color={C.rose} /></mesh>
    </group>
  )
}

/* ------------------------------ Recepção ------------------------------ */
function Reception({ tex }) {
  const books = useMemo(() => Array.from({ length: 36 }, (_, i) => ({
    y: 0.6 + Math.floor(i / 9) * 0.75, z: -1.8 - (i % 9) * 0.42 - Math.floor(i / 9) * 0.05,
    h: 0.35 + ((i * 7) % 5) * 0.05, c: [C.rose, C.navy, C.violet, C.sky, '#F2B632', '#fff'][(i * 5) % 6],
  })), [])
  return (
    <group>
      {/* piso, teto e paredes laterais (sala z 0 → -12, x ±5) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -6]}><planeGeometry args={[10, 12]} /><Mat color="#EFE7DA" roughness={0.35} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.8, -6]}><planeGeometry args={[10, 12]} /><Mat color="#D8D2C8" /></mesh>
      <Box p={[-5, 1.9, -6]} s={[0.2, 3.8, 12]} c={C.cream} />
      <Box p={[5, 1.9, -6]} s={[0.2, 3.8, 12]} c={C.cream} />
      {/* spots no teto */}
      {[-2, 2].flatMap((x) => [-3, -7, -10].map((z) => (
        <mesh key={`${x}${z}`} rotation={[Math.PI / 2, 0, 0]} position={[x, 3.78, z]}><circleGeometry args={[0.12, 12]} /><meshBasicMaterial color="#FFF4D6" /></mesh>
      )))}

      {/* parede do fundo (z=-12) com vão da porta em x -3.9..-2.3 */}
      <Box p={[-4.45, 1.9, -12]} s={[1.1, 3.8, 0.2]} c={C.cream} />
      <Box p={[-3.1, 3.2, -12]} s={[1.6, 1.2, 0.2]} c={C.cream} />
      <Box p={[1.35, 1.9, -12]} s={[7.3, 3.8, 0.2]} c={C.cream} />
      {/* painel de madeira + sanca azul + luz quente */}
      <mesh position={[1.6, 1.75, -11.88]}><planeGeometry args={[6.2, 3.5]} /><meshStandardMaterial map={tex.wood} roughness={0.7} /></mesh>
      <Box p={[0.2, 3.6, -11.5]} s={[9.6, 0.25, 0.9]} c={C.navy} />
      <mesh position={[1.6, 3.46, -11.86]}><planeGeometry args={[6.2, 0.08]} /><meshBasicMaterial color="#FFC98A" toneMapped={false} /></mesh>
      {/* porta azul (moldura) e listras */}
      <Box p={[-3.95, 1.3, -12]} s={[0.1, 2.6, 0.3]} c={C.navy} />
      <Box p={[-2.25, 1.3, -12]} s={[0.1, 2.6, 0.3]} c={C.navy} />
      <Box p={[-3.1, 2.6, -12]} s={[1.8, 0.1, 0.3]} c={C.navy} />
      <mesh position={[-1.85, 1.75, -11.88]}><planeGeometry args={[0.6, 3.5]} /><meshStandardMaterial map={tex.stripes} /></mesh>
      {/* logo iluminado */}
      <mesh position={[1.6, 2.15, -11.85]}><planeGeometry args={[3.4, 3.4]} /><meshBasicMaterial map={tex.glow} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} /></mesh>
      <mesh position={[1.6, 2.15, -11.83]}><circleGeometry args={[1.05, 48]} /><meshBasicMaterial map={tex.logo} toneMapped={false} /></mesh>

      {/* sofá com almofadas azuis */}
      <group position={[1.6, 0, -10.9]}>
        <Box p={[0, 0.3, 0]} s={[3.2, 0.45, 1]} c="#E4DED5" />
        <Box p={[0, 0.8, -0.4]} s={[3.2, 0.7, 0.25]} c="#E4DED5" />
        <Box p={[-1.68, 0.45, 0]} s={[0.18, 0.75, 1.05]} c={C.wood} />
        <Box p={[1.68, 0.45, 0]} s={[0.18, 0.75, 1.05]} c={C.wood} />
        {[-1.15, -0.4, 0.35, 1.1].map((x, i) => <Box key={x} p={[x, 0.85, -0.22]} s={[0.62, 0.55, 0.18]} r={[-0.2, 0, i % 2 ? 0.05 : -0.05]} c={C.navy} />)}
      </group>
      <Plant p={[4, 0, -10.8]} s={1.3} />
      <Plant p={[-4.2, 0, -3]} s={0.9} />
      {/* balcão da recepção */}
      <group position={[-3.4, 0, -5.5]}>
        <Box p={[0, 0.55, 0]} s={[1, 1.1, 2.6]} c={C.white} />
        <mesh position={[0.51, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[2.6, 0.5]} /><Mat color={C.navy} /></mesh>
        <mesh position={[0.52, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.22, 32]} /><meshBasicMaterial map={tex.logo} toneMapped={false} /></mesh>
        <Box p={[0, 1.12, 0]} s={[1.1, 0.05, 2.7]} c={C.wood} />
      </group>
      {/* estante de madeira com livros (parede direita) */}
      <Box p={[4.75, 1.8, -3.6]} s={[0.4, 3.4, 4]} c={C.wood} />
      {[0.4, 1.15, 1.9, 2.65].map((y) => <Box key={y} p={[4.5, y, -3.6]} s={[0.5, 0.05, 3.9]} c="#6B3E1F" />)}
      {books.map((b, i) => <Box key={i} p={[4.5, b.y + b.h / 2 - 0.15, b.z]} s={[0.36, b.h, 0.3]} c={b.c} />)}
      {/* camisetas Bloom */}
      {[-6.6, -7.6].map((z) => (
        <group key={z} position={[-4.85, 2, z]}>
          <Box p={[0, 0, 0]} s={[0.05, 0.75, 0.6]} c="#fff" />
          <mesh position={[0.04, 0.1, 0]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.14, 24]} /><meshBasicMaterial map={tex.logo} toneMapped={false} /></mesh>
        </group>
      ))}
      <pointLight position={[1.6, 2.4, -9.5]} color="#FFC98A" intensity={4} distance={9} decay={1.4} />
      <pointLight position={[0, 2.4, -4]} color="#FFF1DC" intensity={3} distance={10} decay={1.4} />
    </group>
  )
}

/* ---------------------------- Sala de aula ---------------------------- */
function Classroom({ tex }) {
  const desks = useMemo(() => {
    const out = []
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) out.push({ x: (c - 1) * 2.4, z: -19 - r * 1.9, i: r * 3 + c })
    return out
  }, [])
  const books = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    y: 0.35 + Math.floor(i / 10) * 0.6, z: -18.4 - (i % 10) * 0.3, h: 0.3 + ((i * 3) % 4) * 0.05,
    c: [C.rose, C.navy, '#F2B632', C.violet, C.sky, C.green][(i * 7) % 6],
  })), [])
  return (
    <group>
      {/* sala: x ±6, z -12 → -26 */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -19]}><planeGeometry args={[12, 14]} /><Mat color="#D9B992" /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.8, -19]}><planeGeometry args={[12, 14]} /><Mat color="#DAD6E6" /></mesh>
      <Box p={[-6, 1.9, -19]} s={[0.2, 3.8, 14]} c="#F1ECFF" />
      <Box p={[6, 1.9, -19]} s={[0.2, 3.8, 14]} c="#F1ECFF" />
      <Box p={[0, 1.9, -26]} s={[12, 3.8, 0.2]} c={C.navy} />
      <Box p={[-4.95, 1.9, -12.05]} s={[2.1, 3.8, 0.1]} c="#F1ECFF" />
      <Box p={[1.85, 1.9, -12.05]} s={[8.3, 3.8, 0.1]} c="#F1ECFF" />
      {/* quadro */}
      <Box p={[0, 1.95, -25.85]} s={[6.4, 2.6, 0.08]} c="#CFD5E2" />
      <mesh position={[0, 1.95, -25.8]}><planeGeometry args={[6.2, 2.4]} /><meshBasicMaterial map={tex.board} toneMapped={false} /></mesh>
      <Box p={[0, 0.6, -25.7]} s={[6.2, 0.06, 0.15]} c="#CFD5E2" />
      {/* cartazes */}
      <mesh position={[-4.4, 2, -25.88]}><planeGeometry args={[1.3, 1.8]} /><meshBasicMaterial map={tex.posterEn} toneMapped={false} /></mesh>
      <mesh position={[4.4, 2, -25.88]}><planeGeometry args={[1.3, 1.8]} /><meshBasicMaterial map={tex.posterEs} toneMapped={false} /></mesh>
      <mesh position={[5.88, 2.2, -14.6]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[1.2, 1.6]} /><meshBasicMaterial map={tex.posterAbc} toneMapped={false} /></mesh>
      {/* janelas (parede esquerda) */}
      {[-16, -20, -24].map((z) => (
        <group key={z}>
          <mesh position={[-5.88, 2.1, z]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[2.2, 1.6]} /><meshBasicMaterial color="#CFE6FF" /></mesh>
          <Box p={[-5.86, 2.1, z]} s={[0.05, 1.6, 0.06]} c="#fff" />
        </group>
      ))}
      {/* mesa do professor */}
      <group position={[-3.6, 0, -24.4]}>
        <Box p={[0, 0.75, 0]} s={[1.8, 0.08, 0.9]} c={C.wood} />
        <Box p={[0, 0.38, 0]} s={[1.7, 0.7, 0.8]} c={C.white} />
        <Box p={[0.4, 0.86, 0]} s={[0.5, 0.12, 0.35]} c={C.rose} />
        <mesh position={[-0.4, 0.95, 0]}><sphereGeometry args={[0.18, 10, 8]} /><Mat color="#58A0F5" /></mesh>
      </group>
      {/* carteiras */}
      {desks.map((d) => (
        <group key={d.i} position={[d.x, 0, d.z]}>
          <Box p={[0, 0.74, 0]} s={[1.2, 0.06, 0.7]} c="#F8F6F2" />
          {[[-0.5, -0.28], [0.5, -0.28], [-0.5, 0.28], [0.5, 0.28]].map(([x, z]) => <Box key={`${x}${z}`} p={[x, 0.37, z]} s={[0.05, 0.74, 0.05]} c={C.navy} />)}
          <Box p={[0, 0.45, 0.7]} s={[0.5, 0.06, 0.45]} c={d.i % 2 ? C.rose : C.sky} />
          <Box p={[0, 0.75, 0.92]} s={[0.5, 0.55, 0.06]} c={d.i % 2 ? C.rose : C.sky} />
          <Box p={[0, 0.22, 0.7]} s={[0.05, 0.44, 0.05]} c={C.navy} />
          <Box p={[0.2, 0.79, 0]} s={[0.35, 0.04, 0.25]} c={['#F2B632', C.violet, '#fff'][d.i % 3]} />
        </group>
      ))}
      {/* estante de livros */}
      <Box p={[5.75, 1.25, -19.8]} s={[0.45, 2.5, 3.2]} c={C.wood} />
      {[0.15, 0.75, 1.35, 1.95].map((y) => <Box key={y} p={[5.5, y, -19.8]} s={[0.4, 0.04, 3.1]} c="#6B3E1F" />)}
      {books.map((b, i) => <Box key={i} p={[5.5, b.y + b.h / 2 - 0.15, b.z]} s={[0.3, b.h, 0.22]} c={b.c} />)}
      {/* globo */}
      <mesh position={[5.5, 2.75, -19]}><icosahedronGeometry args={[0.28, 1]} /><Mat color={C.sky} /></mesh>
      <Plant p={[5.2, 0, -25]} s={1.1} pot={C.rose} />
      <pointLight position={[0, 2.5, -18]} color="#FFF6E8" intensity={4} distance={12} decay={1.4} />
      <pointLight position={[0, 2.5, -23]} color="#FFFFFF" intensity={3} distance={8} decay={1.4} />
    </group>
  )
}

function World({ progress }) {
  const tex = useMemo(() => ({
    logo: logoTexture(), board: boardTexture(), stripes: stripesTexture(), wood: woodTexture(), sign: signTexture(),
    glow: glowTexture(), posterEn: posterTexture('en'), posterEs: posterTexture('es'), posterAbc: posterTexture('abc'),
  }), [])
  return (
    <>
      <hemisphereLight args={['#EAF0FF', '#C8B79F', 1.3]} />
      <directionalLight position={[6, 12, 14]} intensity={1.6} color="#FFF3E0" />
      <fog attach="fog" args={['#f1d7e6', 30, 70]} />
      <Facade tex={tex} progress={progress} />
      <Reception tex={tex} />
      <Classroom tex={tex} />
      <Bird3D progress={progress} />
      <Rig progress={progress} />
    </>
  )
}

/** progress: { current: number, instant?: boolean } */
const FONTS = ['900 40px Montserrat', '800 40px Montserrat', '600 40px Caveat', '700 40px Inter']

export default function SchoolScene({ progress, active = true, capture = false }) {
  const [fonts, setFonts] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setFonts(true), 2500)
    Promise.all(FONTS.map((f) => document.fonts?.load(f))).catch(() => {}).finally(() => { clearTimeout(t); setFonts(true) })
    return () => clearTimeout(t)
  }, [])
  if (!fonts) return null
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={capture ? 1 : [1, 1.75]}
      camera={{ fov: 55, near: 0.1, far: 120, position: [0, 2.6, 17] }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: capture, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.05 }}
    >
      <World progress={progress} />
    </Canvas>
  )
}
