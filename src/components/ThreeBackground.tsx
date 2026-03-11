import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedShapes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.x = Math.cos(t / 4) / 8;
    groupRef.current.rotation.y = Math.sin(t / 4) / 8;
    groupRef.current.position.y = Math.sin(t / 2) / 10;
  });

  return (
    <group ref={groupRef}>
      <Float speed={4} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1, 64, 64]} position={[-2, 1, -2]}>
          <MeshDistortMaterial
            color="#6366f1"
            speed={2}
            distort={0.4}
            radius={1}
          />
        </Sphere>
      </Float>

      <Float speed={3} rotationIntensity={2} floatIntensity={1}>
        <Sphere args={[0.8, 64, 64]} position={[2, -1, -3]}>
          <MeshDistortMaterial
            color="#a855f7"
            speed={3}
            distort={0.5}
            radius={1}
          />
        </Sphere>
      </Float>

      <Float speed={5} rotationIntensity={1} floatIntensity={3}>
        <Sphere args={[0.5, 64, 64]} position={[0, 2, -4]}>
          <MeshDistortMaterial
            color="#ec4899"
            speed={4}
            distort={0.6}
            radius={1}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function Particles({ count = 1000 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 20;
      p[i * 3 + 1] = (Math.random() - 0.5) * 20;
      p[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += 0.001;
    pointsRef.current.rotation.x += 0.0005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

export default function ThreeBackground() {
  return (
    <div className="fixed inset-0 -z-10 bg-darker overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <AnimatedShapes />
        <Particles count={2000} />
      </Canvas>
    </div>
  );
}
