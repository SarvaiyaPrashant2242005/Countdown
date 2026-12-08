import React, { Component, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Error boundary so if WebGL fails on any older/restricted browser,
 * the experience falls back cleanly to CSS atmospheric glows without crashing.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Graceful fallback handled in render
  }

  render() {
    if (this.state.hasError) {
      return <div className="scene3d-fallback" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

function GoldenDustField({ count = 240, spread = 14 }) {
  const pointsRef = useRef(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#F5E1A4');
    const c2 = new THREE.Color('#D4AF37');
    const c3 = new THREE.Color('#57B88F');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Deterministic pseudo-random distribution based on index for purity
      const r1 = Math.sin(i * 12.9898) * 43758.5453;
      const r2 = Math.sin(i * 78.233) * 43758.5453;
      const r3 = Math.sin(i * 45.164) * 43758.5453;
      const f1 = r1 - Math.floor(r1);
      const f2 = r2 - Math.floor(r2);
      const f3 = r3 - Math.floor(r3);

      pos[i3] = (f1 - 0.5) * spread;
      pos[i3 + 1] = (f2 - 0.5) * (spread * 0.72);
      pos[i3 + 2] = (f3 - 0.5) * 8 - 1;

      const mixColor = i % 9 === 0 ? c3 : i % 2 === 0 ? c1 : c2;
      col[i3] = mixColor.r;
      col[i3 + 1] = mixColor.g;
      col[i3 + 2] = mixColor.b;
    }
    return { positions: pos, colors: col };
  }, [count, spread]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y += delta * 0.024;
    pointsRef.current.rotation.x = Math.sin(t * 0.14) * 0.05;
    pointsRef.current.position.y = Math.sin(t * 0.35) * 0.18;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function IntertwinedHalos() {
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.09;
      outerRingRef.current.rotation.x = Math.sin(t * 0.25) * 0.28 + 0.45;
      outerRingRef.current.rotation.y = Math.cos(t * 0.2) * 0.22;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.12;
      innerRingRef.current.rotation.x = Math.cos(t * 0.22) * 0.3 - 0.35;
      innerRingRef.current.rotation.y = Math.sin(t * 0.25) * 0.28;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.22} floatIntensity={0.4}>
      <group position={[0, 0, -1.6]}>
        <mesh ref={outerRingRef}>
          <torusGeometry args={[2.65, 0.014, 16, 120]} />
          <meshStandardMaterial
            color="#E8C97A"
            metalness={0.85}
            roughness={0.22}
            emissive="#8F6B1A"
            emissiveIntensity={0.45}
            transparent
            opacity={0.55}
          />
        </mesh>
        <mesh ref={innerRingRef}>
          <torusGeometry args={[2.18, 0.01, 16, 120]} />
          <meshStandardMaterial
            color="#F5E1A4"
            metalness={0.9}
            roughness={0.18}
            emissive="#A67C22"
            emissiveIntensity={0.35}
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>
    </Float>
  );
}

function ParallaxRig() {
  useFrame((state) => {
    // Subtle mouse parallax camera motion
    const targetX = state.pointer.x * 0.42;
    const targetY = state.pointer.y * 0.26;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.04);
    state.camera.lookAt(0, 0, -1);
  });
  return null;
}

/**
 * Lightweight 3D ambient luxury scene with mouse parallax, golden particles,
 * and optional intertwined celestial wedding rings.
 */
export function LuxuryScene3D({ variant = 'opening', className = '' }) {
  const showHalos = variant === 'opening' || variant === 'final';
  const particleCount = variant === 'opening' ? 280 : variant === 'final' ? 220 : 140;

  return (
    <div className={`scene3d-wrapper ${className}`} aria-hidden="true">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 48 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.45} />
          <pointLight position={[4, 4, 4]} intensity={1.8} color="#F5E1A4" />
          <pointLight position={[-4, -3, 2]} intensity={1.1} color="#28805B" />

          <ParallaxRig />
          <GoldenDustField count={particleCount} />
          <Sparkles
            count={variant === 'opening' ? 75 : 48}
            scale={[11, 7, 5]}
            size={2.2}
            speed={0.32}
            opacity={0.62}
            color="#F5E1A4"
          />
          {showHalos && <IntertwinedHalos />}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}

export default LuxuryScene3D;
