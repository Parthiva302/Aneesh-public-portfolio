"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Float } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

export interface ConstellationNode {
  id: string;
  label: string;
  color: string;
  position: [number, number, number];
}

interface ConstellationProps {
  nodes: ConstellationNode[];
  activeId: string | null;
  onSelect: (id: string) => void;
}

function ConstellationGraph({ nodes, activeId, onSelect }: ConstellationProps) {
  const groupRef = useRef<THREE.Group>(null);

  const edges = useMemo(() => {
    const pairs: Array<{ start: [number, number, number]; end: [number, number, number]; key: string }> = [];
    for (let i = 0; i < nodes.length; i++) {
      const next = (i + 1) % nodes.length;
      pairs.push({
        start: nodes[i].position,
        end: nodes[next].position,
        key: `${nodes[i].id}-${nodes[next].id}`,
      });
      const across = (i + 2) % nodes.length;
      pairs.push({
        start: nodes[i].position,
        end: nodes[across].position,
        key: `${nodes[i].id}-${nodes[across].id}-cross`,
      });
    }
    return pairs;
  }, [nodes]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = t * 0.12 + state.pointer.x * 0.3;
    const targetRotX = state.pointer.y * 0.2;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 2.5);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 2.5);
  });

  return (
    <group ref={groupRef}>
      {/* Central core */}
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#3B82F6"
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>

      {/* Connections */}
      {edges.map((edge) => (
        <Line
          key={edge.key}
          points={[edge.start, edge.end]}
          color="#475569"
          lineWidth={1}
          transparent
          opacity={0.35}
        />
      ))}

      {/* Satellite nodes */}
      {nodes.map((node) => {
        const isActive = activeId === node.id;
        return (
          <Float key={node.id} speed={1.5} floatIntensity={0.25} rotationIntensity={0.2}>
            <group position={node.position}>
              <mesh
                scale={isActive ? 1.38 : 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(node.id);
                }}
                onPointerOver={() => {
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "auto";
                }}
              >
                <icosahedronGeometry args={[0.24, 1]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isActive ? 1.8 : 0.75}
                  roughness={0.2}
                  metalness={0.3}
                />
              </mesh>
              {isActive && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[0.34, 0.39, 32]} />
                  <meshBasicMaterial color={node.color} side={THREE.DoubleSide} transparent opacity={0.85} />
                </mesh>
              )}
            </group>
          </Float>
        );
      })}
    </group>
  );
}

export default function TechConstellationCanvas(props: ConstellationProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.2], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} />
      <pointLight position={[-3, -2, 3]} intensity={1} color="#8B5CF6" />
      <ConstellationGraph {...props} />
    </Canvas>
  );
}
