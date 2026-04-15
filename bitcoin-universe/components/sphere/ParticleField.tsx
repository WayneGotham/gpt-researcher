'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { VERTEX_SHADER, FRAGMENT_SHADER } from './SphereShaders';
import { useSphereStore } from '@/hooks/useSphereInteraction';
import { CATEGORY_COLORS, particleSize, type ParticleData } from '@/lib/particle-data';
import type { Vec3 } from '@/lib/fibonacci-sphere';

interface Props {
  particles: ParticleData[];
  positions: Vec3[];
}

// Lerp factor for alpha animation — 0.15 ≈ 400ms at 60fps
const ALPHA_LERP = 0.15;
const BASE_ALPHA = 0.7;
const FADED_ALPHA = 0.05;
const HOVER_ALPHA = 1.0;
const REF_DIST = 14.0; // camera reference distance for size scaling

export function ParticleField({ particles, positions }: Props) {
  const pointsRef = useRef<THREE.Points>(null);
  const frameRef = useRef(0);
  const startTimeRef = useRef(Date.now());
  const prevHoveredRef = useRef<number | null>(null);

  const { camera, size: canvasSize, raycaster, pointer } = useThree();

  const {
    hoveredIndex,
    visibleCategories,
    setHovered,
    setSelected,
    setHoveredScreenPos,
  } = useSphereStore();

  // ── Build all GPU buffers once ──────────────────────────────────────────
  const {
    geometry,
    material,
    posArr,
    alphaArr,
    targetAlphaArr,
  } = useMemo(() => {
    const n = particles.length;
    const posArr      = new Float32Array(n * 3);
    const colArr      = new Float32Array(n * 3);
    const sizeArr     = new Float32Array(n);
    const alphaArr    = new Float32Array(n); // starts at 0 → fades in with spawn
    const targetArr   = new Float32Array(n).fill(BASE_ALPHA);
    const delayArr    = new Float32Array(n);

    // Seeded deterministic random for delays so they're stable across renders
    let rngSeed = 12345;
    const rng = () => {
      rngSeed = (rngSeed * 1664525 + 1013904223) & 0x7fffffff;
      return rngSeed / 0x7fffffff;
    };

    for (let i = 0; i < n; i++) {
      const p   = particles[i];
      const pos = positions[i];

      posArr[i * 3]     = pos.x;
      posArr[i * 3 + 1] = pos.y;
      posArr[i * 3 + 2] = pos.z;

      const [r, g, b] = CATEGORY_COLORS[p.category];
      colArr[i * 3]     = r;
      colArr[i * 3 + 1] = g;
      colArr[i * 3 + 2] = b;

      sizeArr[i]  = particleSize(p.btcAmount);
      delayArr[i] = rng() * 800; // 0–800ms staggered spawn
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colArr, 3));
    geo.setAttribute('size',     new THREE.BufferAttribute(sizeArr, 1));
    geo.setAttribute('alpha',    new THREE.BufferAttribute(alphaArr, 1));
    geo.setAttribute('delay',    new THREE.BufferAttribute(delayArr, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uElapsed:      { value: 0 },
        uAnimDuration: { value: 800 },
        uRefDist:      { value: REF_DIST },
      },
      vertexShader:   VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent:    true,
      depthWrite:     false,
      blending:       THREE.AdditiveBlending,
    });

    return {
      geometry:      geo,
      material:      mat,
      posArr,
      alphaArr,
      targetAlphaArr: targetArr,
    };
  // particles and positions are stable references — only built once
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Dispose on unmount ──────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  // ── Update target alphas when filter changes ────────────────────────────
  useEffect(() => {
    const allVisible = visibleCategories.length === 6; // 6 categories total
    for (let i = 0; i < particles.length; i++) {
      const visible = allVisible || visibleCategories.includes(particles[i].category);
      targetAlphaArr[i] = visible ? BASE_ALPHA : FADED_ALPHA;
    }
  }, [visibleCategories, particles, targetAlphaArr]);

  // ── Animation frame ─────────────────────────────────────────────────────
  useFrame(() => {
    if (!pointsRef.current) return;

    const mat      = pointsRef.current.material as THREE.ShaderMaterial;
    const elapsed  = Date.now() - startTimeRef.current;
    mat.uniforms.uElapsed.value = elapsed;

    // ── Lerp alpha buffer toward targets ────────────────────────────────
    const alphaAttr = geometry.attributes.alpha as THREE.BufferAttribute;
    let dirty = false;

    for (let i = 0; i < particles.length; i++) {
      const target  = hoveredIndex === i ? HOVER_ALPHA : targetAlphaArr[i];
      const current = alphaArr[i];
      const next    = current + (target - current) * ALPHA_LERP;
      if (Math.abs(next - current) > 0.0005) {
        alphaArr[i] = next;
        dirty = true;
      }
    }
    if (dirty) alphaAttr.needsUpdate = true;

    // ── Raycasting — every 2nd frame for performance ─────────────────────
    frameRef.current++;
    if (frameRef.current % 2 !== 0) return;

    raycaster.params.Points = { threshold: 0.15 };
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObject(pointsRef.current);
    const newIndex = hits.length > 0 ? (hits[0].index ?? null) : null;

    if (newIndex !== prevHoveredRef.current) {
      prevHoveredRef.current = newIndex;
      setHovered(newIndex);

      if (newIndex !== null) {
        // Project 3D position to screen coords for tooltip placement
        const worldPos = new THREE.Vector3(
          posArr[newIndex * 3],
          posArr[newIndex * 3 + 1],
          posArr[newIndex * 3 + 2],
        );
        // Account for parent group rotation by transforming through the object
        pointsRef.current.localToWorld(worldPos);
        worldPos.project(camera);

        setHoveredScreenPos({
          x: ((worldPos.x + 1) / 2) * canvasSize.width,
          y: ((-worldPos.y + 1) / 2) * canvasSize.height,
        });
      } else {
        setHoveredScreenPos(null);
      }
    }
  });

  const handleClick = () => {
    if (hoveredIndex !== null) {
      const { selectedIndex } = useSphereStore.getState();
      setSelected(selectedIndex === hoveredIndex ? null : hoveredIndex);
    }
  };

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={material}
      onClick={handleClick}
    />
  );
}
