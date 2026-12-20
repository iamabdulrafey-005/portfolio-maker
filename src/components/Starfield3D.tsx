"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const STAR_VERTEX = `
  uniform float uTime;
  uniform vec2 uMouse;
  attribute float aSize;
  attribute float aPhase;
  varying float vMix;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.z = mod(pos.z + uTime * 0.35 + 6.0, 12.0) - 6.0;
    pos.x += uMouse.x * 0.35;
    pos.y += uMouse.y * 0.25;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * (160.0 / max(-mvPosition.z, 1.2));

    vMix = 0.5 + 0.5 * sin(aPhase + uTime * 0.45);
    vAlpha = smoothstep(-6.0, -1.0, pos.z) * 0.72;
  }
`;

const STAR_FRAGMENT = `
  varying float vMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float radial = smoothstep(0.5, 0.05, d);
    vec3 indigo = vec3(0.388, 0.400, 0.945); // #6366F1
    vec3 cyan   = vec3(0.133, 0.827, 0.933); // #22D3EE
    vec3 color  = mix(indigo, cyan, vMix);

    gl_FragColor = vec4(color, radial * vAlpha);
  }
`;

function StarfieldScene() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const geoRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();
  const smoothMouse = useRef(new THREE.Vector2(0, 0));

  const starCount = 720;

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

      positions[i * 3] = (r1 - 0.5) * 14;
      positions[i * 3 + 1] = (r2 - 0.5) * 9;
      positions[i * 3 + 2] = (r3 - 0.5) * 12;

      sizes[i] = 0.7 + (i % 4) * 0.28;
      phases[i] = (i % 48) * 0.14;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const uni = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    smoothMouse.current.lerp(pointer, 0.06);

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.copy(smoothMouse.current);
    }

    if (torusRef.current) {
      torusRef.current.rotation.x += dt * 0.11;
      torusRef.current.rotation.y += dt * 0.16;
      torusRef.current.position.x = THREE.MathUtils.lerp(
        torusRef.current.position.x,
        2.1 + smoothMouse.current.x * 0.35,
        0.05
      );
      torusRef.current.position.y = THREE.MathUtils.lerp(
        torusRef.current.position.y,
        0.25 + smoothMouse.current.y * 0.28,
        0.05
      );
    }

    if (geoRef.current) {
      geoRef.current.rotation.y -= dt * 0.12;
      geoRef.current.rotation.z += dt * 0.08;
      geoRef.current.position.x = THREE.MathUtils.lerp(
        geoRef.current.position.x,
        -2.4 - smoothMouse.current.x * 0.25,
        0.05
      );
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
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle rotating wireframe torus-knot */}
      <mesh ref={torusRef} position={[2.1, 0.25, -2.2]}>
        <torusKnotGeometry args={[1.05, 0.28, 72, 12]} />
        <meshBasicMaterial
          color="#6366F1"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>

      {/* Subtle counter-rotating geodesic icosahedron */}
      <mesh ref={geoRef} position={[-2.4, -0.5, -2.8]}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial
          color="#22D3EE"
          wireframe
          transparent
          opacity={0.11}
        />
      </mesh>
    </>
  );
}

export default function Starfield3D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.8], fov: 55 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ pointerEvents: "none" }}
      >
        <StarfieldScene />
      </Canvas>
    </div>
  );
}
