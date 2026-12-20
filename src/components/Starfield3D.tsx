"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const STAR_VERTEX = `
  uniform float uTime;
  uniform float uScrollDepth;
  uniform vec2 uMouse;
  attribute float aSize;
  attribute float aPhase;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    // Scroll down = zoom out / drift deeper; scroll up = zoom in / approach
    pos.z = mod(pos.z + uTime * 0.42 - uScrollDepth * 3.5 + 6.0, 12.0) - 6.0;
    pos.x += uMouse.x * 0.35;
    pos.y += uMouse.y * 0.25;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * (135.0 / max(-mvPosition.z, 1.2));

    vMix = 0.5 + 0.5 * sin(aPhase + uTime * 0.5);
    vAlpha = smoothstep(-6.0, -0.5, pos.z) * 0.85;
  }
`;

const STAR_FRAGMENT = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 color = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(color, vAlpha);
  }
`;

interface SceneProps {
  primaryColor: string;
  secondaryColor: string;
  isLight: boolean;
}

function GeodesicStarScene({
  primaryColor,
  secondaryColor,
  isLight,
}: SceneProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  // Scroll-linked zoom & gravity-roll momentum state
  const scrollDepthRef = useRef(0);
  const smoothDepthRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const rollVelocityRef = useRef(0);
  const wheelOffsetRef = useRef(0);

  const starCount = 520;

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);
    const phases = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 78.233 + 1.3) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 45.164 + 2.9) * 43758.5453;
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 14.5;
      positions[i * 3 + 1] = (r2 - 0.5) * 9.5;
      positions[i * 3 + 2] = (r3 - 0.5) * 12;

      sizes[i] = 0.65 + (i % 4) * 0.28;
      phases[i] = (i % 48) * 0.14;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const uni = {
      uTime: { value: 0 },
      uScrollDepth: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#2563EB") },
      uColorB: { value: new THREE.Color("#E11D48") },
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uColorA.value.set(primaryColor);
      materialRef.current.uniforms.uColorB.value.set(secondaryColor);
    }
  }, [primaryColor, secondaryColor]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollYRef.current;
      lastScrollYRef.current = y;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        window.innerHeight * 0.85,
        1
      );
      scrollDepthRef.current = Math.min(1.25, Math.max(0, y / maxScroll));
      rollVelocityRef.current = THREE.MathUtils.clamp(
        rollVelocityRef.current + delta * 0.045,
        -12,
        12
      );
    };

    const onWheel = (e: WheelEvent) => {
      // Adds responsive gravity roll & zoom impulse even on shorter pages
      rollVelocityRef.current = THREE.MathUtils.clamp(
        rollVelocityRef.current + e.deltaY * 0.025,
        -12,
        12
      );
      wheelOffsetRef.current = THREE.MathUtils.clamp(
        wheelOffsetRef.current + e.deltaY * 0.0018,
        -0.35,
        0.55
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothMouse.current.lerp(pointer, 0.06);

    // Smoothly interpolate zoom depth and decay gravity-roll momentum
    smoothDepthRef.current = THREE.MathUtils.lerp(
      smoothDepthRef.current,
      scrollDepthRef.current,
      0.08
    );
    wheelOffsetRef.current *= 0.94;
    rollVelocityRef.current *= 0.91;

    const vel = rollVelocityRef.current;
    const targetCamZ = 4.35 + smoothDepthRef.current * 3.15 + wheelOffsetRef.current;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      0.08
    );

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uScrollDepth.value = smoothDepthRef.current;
      materialRef.current.uniforms.uMouse.value.copy(smoothMouse.current);
    }

    if (sphereRef.current) {
      // Gravity roll: scrolling down tumbles forward, scrolling up rolls back
      sphereRef.current.rotation.x += dt * 0.08 + vel * 0.0042;
      sphereRef.current.rotation.y += dt * 0.16 + Math.abs(vel) * 0.0022;
      sphereRef.current.rotation.z += vel * 0.0018;

      // Subtle scale & vertical parallax while zooming out/in
      const targetScale = Math.max(0.68, 1.04 - smoothDepthRef.current * 0.24);
      sphereRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sphereRef.current.scale.x, targetScale, 0.08)
      );

      sphereRef.current.position.x = THREE.MathUtils.lerp(
        sphereRef.current.position.x,
        0.15 + smoothMouse.current.x * 0.35,
        0.05
      );
      sphereRef.current.position.y = THREE.MathUtils.lerp(
        sphereRef.current.position.y,
        0.05 + smoothMouse.current.y * 0.28 - smoothDepthRef.current * 0.35,
        0.05
      );
    }

    if (innerRef.current && sphereRef.current) {
      innerRef.current.rotation.x -= dt * 0.06 + vel * 0.0052;
      innerRef.current.rotation.y -= dt * 0.14;
      innerRef.current.rotation.z += dt * 0.1 - vel * 0.002;
      innerRef.current.position.copy(sphereRef.current.position);
      innerRef.current.scale.copy(sphereRef.current.scale);
    }
  });

  return (
    <>
      <points geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={STAR_VERTEX}
          fragmentShader={STAR_FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>

      {/* Center-Stage 3D Wireframe Geodesic Sphere (scroll zoom + gravity roll) */}
      <mesh ref={sphereRef} position={[0.15, 0.05, -0.8]}>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial
          color={primaryColor}
          wireframe
          transparent
          opacity={isLight ? 0.32 : 0.44}
        />
      </mesh>

      {/* Inner Counter-Rotating Wireframe Core */}
      <mesh ref={innerRef} position={[0.15, 0.05, -0.8]}>
        <icosahedronGeometry args={[1.08, 0]} />
        <meshBasicMaterial
          color={secondaryColor}
          wireframe
          transparent
          opacity={isLight ? 0.24 : 0.28}
        />
      </mesh>
    </>
  );
}

export default function Starfield3D({
  primaryColor,
  secondaryColor,
  isLight,
}: SceneProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.35], fov: 52 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
      >
        <GeodesicStarScene
          primaryColor={primaryColor}
          secondaryColor={secondaryColor}
          isLight={isLight}
        />
      </Canvas>
    </div>
  );
}
