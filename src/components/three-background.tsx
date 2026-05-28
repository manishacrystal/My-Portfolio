"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { Points } from "three";

function SignalField() {
  const ref = useRef<Points>(null);
  const points = useMemo(() => {
    const values = new Float32Array(150 * 3);
    for (let i = 0; i < values.length; i += 3) {
      values[i] = (Math.random() - 0.5) * 8;
      values[i + 1] = (Math.random() - 0.5) * 4.5;
      values[i + 2] = (Math.random() - 0.5) * 3;
    }
    return values;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.035;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.18) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#4fe3c1" transparent opacity={0.52} />
    </points>
  );
}

export function ThreeBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-70">
      <Canvas camera={{ position: [0, 0, 5], fov: 58 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.3}>
          <SignalField />
        </Float>
        <Sparkles count={70} speed={0.22} size={1.4} color="#7aa7ff" opacity={0.26} scale={[7, 4, 2]} />
      </Canvas>
    </div>
  );
}
