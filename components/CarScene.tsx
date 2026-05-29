"use client";
import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function Car() {
  const { scene } = useGLTF("/toyota_corolla_ae86_trueno.glb");
  const groupRef = useRef<THREE.Group>(null!);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Lee scroll directamente — sin re-renders de React
    const progress = Math.min(window.scrollY / 320, 1);
    const targetY  = 0.72 - progress * 0.72;
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * Math.min(delta * 5, 1);
    groupRef.current.position.y =
      -0.5 + Math.sin(state.clock.elapsedTime * 0.6) * 0.03;
  });

  return (
    <group ref={groupRef} rotation={[0.04, 0.72, 0]} scale={0.32} position={[0, -0.1, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function Particles() {
  const count = 60;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  const ref = useRef<THREE.Points>(null!);
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#14b8a6" size={0.035} transparent opacity={0.5} />
    </points>
  );
}

export default function CarScene() {
  return (
    <Canvas
      camera={{ position: [0.4, 0.6, 3.2], fov: 42 }}
      shadows={{ type: THREE.PCFShadowMap }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 4]}  intensity={1.4} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight       position={[-3, 2, -2]} intensity={0.7} color="#14b8a6" />
      <pointLight       position={[3, 0, 3]}   intensity={0.4} color="#06b6d4" />
      <spotLight        position={[0, 5, 0]}   intensity={0.6} angle={0.4} penumbra={0.6} color="#fff" castShadow />

      <Suspense fallback={null}>
        <Car />
        <Environment preset="night" />
        <ContactShadows position={[0, -0.8, 0]} opacity={0.45} scale={8} blur={2.5} far={3} color="#0d9488" />
      </Suspense>

      <Particles />
    </Canvas>
  );
}
