"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aScale;
  attribute float aPhase;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Gentle orbital wave
    float wave = sin(pos.x * 1.3 + uTime * 0.65 + aPhase) * cos(pos.y * 1.2 + uTime * 0.5);
    pos.z += wave * 0.35;
    pos.y += sin(uTime * 0.45 + aPhase) * 0.14;

    // Bend smoothly around cursor in normalized world space
    vec2 mouseWorld = uMouse * 3.2;
    vec2 delta = pos.xy - mouseWorld;
    float dist = length(delta);
    float influence = smoothstep(2.4, 0.0, dist);
    pos.xy += normalize(delta + vec2(0.0001)) * influence * 0.48;
    pos.z += influence * 0.65;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * (185.0 / -mvPosition.z) * (1.0 + influence * 0.65);

    vMix = clamp(0.5 + 0.5 * sin(aPhase + uTime * 0.4) + influence * 0.45, 0.0, 1.0);
    vAlpha = 0.45 + influence * 0.45;
  }
`;

const FRAGMENT_SHADER = `
  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float radial = smoothstep(0.5, 0.05, d);
    vec3 violet = vec3(0.545, 0.361, 0.965); // #8B5CF6
    vec3 coral  = vec3(0.957, 0.247, 0.369); // #F43F5E
    vec3 sky    = vec3(0.220, 0.741, 0.973); // #38BDF8
    vec3 base   = mix(violet, coral, vMix);
    vec3 color  = mix(base, sky, smoothstep(0.65, 1.0, vAlpha) * 0.45);

    gl_FragColor = vec4(color, radial * vAlpha);
  }
`;

function NeuralParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const count = 820;

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution for clean hydration/render stability
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const s2 = Math.sin(i * 78.233 + 1.7) * 43758.5453;
      const r2 = s2 - Math.floor(s2);
      const s3 = Math.sin(i * 39.425 + 4.1) * 43758.5453;
      const r3 = s3 - Math.floor(s3);

      const radius = 1.1 + r1 * 3.8;
      const theta = r2 * Math.PI * 2;
      const phi = Math.acos(2 * r3 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi) * 0.65;

      scales[i] = 0.6 + (i % 5) * 0.22;
      phases[i] = (i % 64) * 0.1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const uni = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothMouse.current.lerp(pointer, 0.08);
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.copy(smoothMouse.current);
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.045;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        smoothMouse.current.y * 0.18,
        0.05
      );
    }

    if (wireRef.current) {
      wireRef.current.rotation.y += dt * 0.12;
      wireRef.current.rotation.x += dt * 0.06;
      wireRef.current.position.x = THREE.MathUtils.lerp(
        wireRef.current.position.x,
        1.15 + smoothMouse.current.x * 0.28,
        0.05
      );
      wireRef.current.position.y = THREE.MathUtils.lerp(
        wireRef.current.position.y,
        smoothMouse.current.y * 0.22,
        0.05
      );
    }

    if (innerRef.current && wireRef.current) {
      innerRef.current.rotation.y -= dt * 0.16;
      innerRef.current.rotation.z += dt * 0.08;
      innerRef.current.position.copy(wireRef.current.position);
    }
  });

  return (
    <>
      <points ref={pointsRef} geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh ref={wireRef} position={[1.15, 0, -0.35]}>
        <icosahedronGeometry args={[1.42, 1]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.24}
        />
      </mesh>

      <mesh ref={innerRef} position={[1.15, 0, -0.35]}>
        <octahedronGeometry args={[0.82, 0]} />
        <meshBasicMaterial
          color="#F43F5E"
          wireframe
          transparent
          opacity={0.2}
        />
      </mesh>
    </>
  );
}

export default function HeroWebGL() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
      >
        <NeuralParticleField />
      </Canvas>
    </div>
  );
}
