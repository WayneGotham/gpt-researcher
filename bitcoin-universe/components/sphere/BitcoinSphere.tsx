'use client';

import { Suspense, useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';

import { ParticleField } from './ParticleField';
import { fibonacciSphere } from '@/lib/fibonacci-sphere';
import { generateParticles } from '@/lib/particle-data';
import { useSphereStore } from '@/hooks/useSphereInteraction';
import { setTooltipParticles } from '@/components/ui/ParticleTooltip';
import { setPanelParticles } from '@/components/ui/WalletCard';

// ── Mobile / low-end detection (client-only) ──────────────────────────────
function getDeviceProfile() {
  if (typeof window === 'undefined') return { particleCount: 21000, bloom: true };
  const mobile = window.innerWidth < 768;
  const lowEnd = typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 4;
  return {
    particleCount: mobile ? 10500 : 21000,
    bloom: !(mobile || lowEnd),
    dpr: Math.min(window.devicePixelRatio || 1, 2) as number,
  };
}

// ── Stable particle + position data (generated once per session) ──────────
// Declared at module level so it persists across hot-reloads in dev
let _particles: ReturnType<typeof generateParticles> | null = null;
let _positions: ReturnType<typeof fibonacciSphere> | null = null;

function getParticleData(count: number) {
  if (!_particles || _particles.length !== count) {
    _particles = generateParticles(count);
    _positions = fibonacciSphere(count, 5); // radius 5 units
  }
  return { particles: _particles, positions: _positions! };
}

// ── Camera fly-in animation ───────────────────────────────────────────────
function CameraAnimator() {
  const { camera } = useThree();
  const animated = useRef(false);

  useEffect(() => {
    if (animated.current) return;
    animated.current = true;
    camera.position.set(0, 0, 30);
    gsap.to(camera.position, {
      z: 14,
      duration: 2.5,
      ease: 'expo.out',
    });
  }, [camera]);

  return null;
}

// ── Auto-rotating group + OrbitControls integration ───────────────────────
function RotatingGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const hoveredIndex = useSphereStore((s) => s.hoveredIndex);

  useFrame(() => {
    if (!groupRef.current || hoveredIndex !== null) return;
    groupRef.current.rotation.y += 0.001;
  });

  return <group ref={groupRef}>{children}</group>;
}

// ── Atmosphere ring (represents the 21M hard cap) ─────────────────────────
function AtmosphereRing() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    // Pulse 0.3 → 0.7 on a 3-second sine loop
    mat.opacity = 0.3 + 0.2 * Math.sin(clock.getElapsedTime() * ((2 * Math.PI) / 3));
  });

  return (
    <mesh ref={meshRef} rotation={[Math.PI / 12, 0, 0]}>
      <torusGeometry args={[5.5, 0.03, 16, 120]} />
      <meshBasicMaterial color="#F7C948" transparent opacity={0.5} />
    </mesh>
  );
}

// ── Inner scene (needs Canvas context) ───────────────────────────────────
interface SceneProps {
  bloom: boolean;
  particles: ReturnType<typeof generateParticles>;
  positions: ReturnType<typeof fibonacciSphere>;
}

function Scene({ bloom, particles, positions }: SceneProps) {
  return (
    <>
      <CameraAnimator />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={6}
        maxDistance={40}
        makeDefault
      />

      <RotatingGroup>
        <ParticleField particles={particles} positions={positions} />
        <AtmosphereRing />
      </RotatingGroup>

      {bloom && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.1}
            luminanceSmoothing={0.9}
            intensity={0.4}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </>
  );
}

// ── Public component ──────────────────────────────────────────────────────
export default function BitcoinSphere() {
  const profile = useMemo(() => getDeviceProfile(), []);
  const { particles, positions } = useMemo(() => {
    const data = getParticleData(profile.particleCount);
    // Wire particle data to tooltip + side panel (module-level refs)
    setTooltipParticles(data.particles);
    setPanelParticles(data.particles);
    return data;
  }, [profile.particleCount]);

  return (
    <Canvas
      camera={{ fov: 60, position: [0, 0, 30], near: 0.1, far: 200 }}
      gl={{
        alpha: true,            // transparent background → starfield shows through
        antialias: true,
        powerPreference: 'high-performance',
      }}
      dpr={profile.dpr}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <Scene
          bloom={profile.bloom}
          particles={particles}
          positions={positions}
        />
      </Suspense>
    </Canvas>
  );
}
