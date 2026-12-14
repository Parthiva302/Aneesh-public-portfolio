"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function NeuralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.x * 0.35;
    const targetY = state.pointer.y * 0.25;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, delta * 3);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, delta * 3);
    }

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.18;
      outerRef.current.rotation.x = Math.sin(t * 0.35) * 0.15;
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.32;
      innerRef.current.rotation.z += delta * 0.16;
    }

    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.28;
    if (ring2Ref.current) ring2Ref.current.rotation.z = -t * 0.22;
    if (ring3Ref.current) ring3Ref.current.rotation.x = t * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
        {/* Outer refractive crystal shell */}
        <mesh ref={outerRef} scale={1.32}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color="#8B5CF6"
            roughness={0.08}
            metalness={0.15}
            transmission={0.78}
            ior={1.45}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.1}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Inner wireframe neural lattice */}
        <mesh ref={innerRef} scale={0.95}>
          <octahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#06B6D4" wireframe transparent opacity={0.45} />
        </mesh>

        {/* Glowing nucleus */}
        <mesh scale={0.42}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#8B5CF6"
            emissiveIntensity={2.2}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.9, 0.014, 16, 96]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.55} />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.4, 0.3]}>
          <torusGeometry args={[2.25, 0.012, 16, 96]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.42} />
        </mesh>

        {/* Orbital Ring 3 */}
        <mesh ref={ring3Ref} rotation={[0.4, Math.PI / 4, 0]}>
          <torusGeometry args={[2.55, 0.01, 16, 96]} />
          <meshBasicMaterial color="#06B6D4" transparent opacity={0.32} />
        </mesh>
      </Float>
    </group>
  );
}

function AmbientField() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 95;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 11;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#94A3B8"
        sizeAttenuation
        transparent
        opacity={0.45}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-5, -3, 3]} intensity={1.1} color="#8B5CF6" />
        <pointLight position={[2, 2, 3]} intensity={1.5} color="#06B6D4" />
        <pointLight position={[-2, -2, 2]} intensity={1.2} color="#3B82F6" />

        <NeuralCore />
        <Sparkles count={40} scale={5.5} size={1.6} speed={0.3} opacity={0.45} color="#38BDF8" />
        <AmbientField />
      </Canvas>
    </div>
  );
}
