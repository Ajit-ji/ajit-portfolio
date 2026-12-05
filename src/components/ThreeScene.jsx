
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";

function AbstractObject() {
  const meshRef = useRef(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.12;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.5}
      floatIntensity={0.7}
    >
      <mesh
  ref={meshRef}
  position={[1.15, 0, 0]}
  scale={0.95}
>
        <icosahedronGeometry args={[1, 32]} />

        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#32106e"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.3}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[3, 3, 5]}
        intensity={2}
      />

      <pointLight
        position={[-3, -2, 2]}
        color="#2dd4bf"
        intensity={2}
      />

      <AbstractObject />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}

export default ThreeScene;
