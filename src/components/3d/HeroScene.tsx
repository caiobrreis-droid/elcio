'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ── Floating particles ── */
function Particles({ count = 80 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#1a4fd4"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ── Roraima Map Shape ── */
function RoraimaShape() {
  const groupRef = useRef<THREE.Group>(null);

  // Simplified Roraima outline shape
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    // Approximated Roraima state boundaries (normalized to fit scene)
    s.moveTo(0, 2.0);
    s.lineTo(0.8, 2.5);
    s.lineTo(1.5, 2.8);
    s.lineTo(2.2, 2.5);
    s.lineTo(2.5, 1.8);
    s.lineTo(2.8, 1.2);
    s.lineTo(2.5, 0.5);
    s.lineTo(2.0, -0.2);
    s.lineTo(1.5, -0.8);
    s.lineTo(1.0, -1.0);
    s.lineTo(0.5, -0.5);
    s.lineTo(-0.2, 0);
    s.lineTo(-0.5, 0.8);
    s.lineTo(-0.3, 1.5);
    s.closePath();
    return s;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.05;
  });

  // Municipality positions (approximate)
  const municipalities = useMemo(() => [
    { name: 'Boa Vista', x: 1.2, y: 1.0, z: 0.1, size: 0.12 },
    { name: 'Pacaraima', x: 1.0, y: 2.3, z: 0.1, size: 0.06 },
    { name: 'Uiramutã', x: 2.0, y: 2.2, z: 0.1, size: 0.05 },
    { name: 'Normandia', x: 2.2, y: 1.8, z: 0.1, size: 0.05 },
    { name: 'Bonfim', x: 2.4, y: 1.2, z: 0.1, size: 0.05 },
    { name: 'Amajari', x: 0.5, y: 2.0, z: 0.1, size: 0.05 },
    { name: 'Alto Alegre', x: 0.6, y: 1.4, z: 0.1, size: 0.05 },
    { name: 'Mucajaí', x: 0.8, y: 0.5, z: 0.1, size: 0.05 },
    { name: 'Cantá', x: 1.6, y: 0.8, z: 0.1, size: 0.05 },
    { name: 'Iracema', x: 0.4, y: 0.0, z: 0.1, size: 0.05 },
    { name: 'Caracaraí', x: 1.2, y: -0.2, z: 0.1, size: 0.06 },
    { name: 'Rorainópolis', x: 1.0, y: -0.7, z: 0.1, size: 0.06 },
    { name: 'Caroebe', x: 1.8, y: -0.3, z: 0.1, size: 0.05 },
    { name: 'S. J. Baliza', x: 1.5, y: -0.6, z: 0.1, size: 0.05 },
    { name: 'São Luiz', x: 1.3, y: -0.5, z: 0.1, size: 0.05 },
  ], []);

  return (
    <group ref={groupRef} position={[-1.2, -0.5, 0]}>
      {/* Map outline */}
      <mesh>
        <shapeGeometry args={[shape]} />
        <meshBasicMaterial
          color="#1a4fd4"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Map border */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(
              shape.getPoints(30).flatMap(p => [p.x, p.y, 0.05])
            ), 3]}
            count={shape.getPoints(30).length}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#1a4fd4" transparent opacity={0.3} />
      </line>

      {/* Municipality points */}
      {municipalities.map((m, i) => (
        <group key={i} position={[m.x, m.y, m.z]}>
          {/* Glow sphere */}
          <mesh>
            <sphereGeometry args={[m.size, 16, 16]} />
            <meshBasicMaterial
              color={m.name === 'Boa Vista' ? '#c9a84c' : '#1a4fd4'}
              transparent
              opacity={0.8}
            />
          </mesh>
          {/* Outer glow */}
          <mesh>
            <sphereGeometry args={[m.size * 2.5, 16, 16]} />
            <meshBasicMaterial
              color={m.name === 'Boa Vista' ? '#c9a84c' : '#1a4fd4'}
              transparent
              opacity={0.1}
            />
          </mesh>
        </group>
      ))}

      {/* Connection lines between some municipalities */}
      {[
        [1.2, 1.0, 1.0, 2.3],
        [1.2, 1.0, 2.2, 1.8],
        [1.2, 1.0, 0.8, 0.5],
        [1.2, 1.0, 1.6, 0.8],
        [1.2, 1.0, 1.2, -0.2],
        [1.2, -0.2, 1.0, -0.7],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={`line-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array([x1, y1, 0.05, x2, y2, 0.05]), 3]}
              count={2}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#1a4fd4" transparent opacity={0.15} />
        </line>
      ))}
    </group>
  );
}

/* ── Floating decorative rings ── */
function FloatingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.2;
      ring1.current.rotation.z = t * 0.1;
      ring1.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.15;
      ring2.current.rotation.x = t * 0.08;
      ring2.current.position.y = Math.cos(t * 0.4) * 0.2 + 1;
    }
  });

  return (
    <>
      <mesh ref={ring1} position={[3, 0, -2]}>
        <torusGeometry args={[0.8, 0.02, 16, 64]} />
        <meshBasicMaterial color="#c9a84c" transparent opacity={0.25} />
      </mesh>
      <mesh ref={ring2} position={[-2.5, 1.5, -1.5]}>
        <torusGeometry args={[0.5, 0.015, 16, 64]} />
        <meshBasicMaterial color="#1a4fd4" transparent opacity={0.2} />
      </mesh>
    </>
  );
}

/* ── Camera animation ── */
function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.3 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.current.y * 0.2 + 0.5 - camera.position.y) * 0.02;
    camera.lookAt(0.5, 0.5, 0);
  });

  return null;
}

/* ── Main Scene ── */
export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#1a4fd4" />
        <pointLight position={[-3, 2, 4]} intensity={0.3} color="#c9a84c" />

        <CameraRig />
        <Particles count={60} />
        <RoraimaShape />
        <FloatingRings />
      </Canvas>
    </div>
  );
}
