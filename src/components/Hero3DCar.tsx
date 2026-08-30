import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sparkles, Float } from '@react-three/drei';
import { motion } from 'motion/react';
import * as THREE from 'three';
import mercedesHeroCar from '../../images/merecedes/2026mercedescarright.avif';
import { Sparkles as SparkleIcon, Cpu, Gauge, Layers } from 'lucide-react';

interface CarProps {
  teamColor: string;
  wireframe: boolean;
  drsOpen: boolean;
}

const F1Car3DModel: React.FC<CarProps> = ({ teamColor, wireframe, drsOpen }) => {
  const carRef = useRef<THREE.Group>(null!);
  const rearWingRef = useRef<THREE.Mesh>(null!);
  const wheelFLRef = useRef<THREE.Mesh>(null!);
  const wheelFRRef = useRef<THREE.Mesh>(null!);
  const wheelRLRef = useRef<THREE.Mesh>(null!);
  const wheelRRRef = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (carRef.current) {
      carRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.15;
    }
    const spin = delta * 15;
    if (wheelFLRef.current) wheelFLRef.current.rotation.x += spin;
    if (wheelFRRef.current) wheelFRRef.current.rotation.x += spin;
    if (wheelRLRef.current) wheelRLRef.current.rotation.x += spin;
    if (wheelRRRef.current) wheelRRRef.current.rotation.x += spin;

    if (rearWingRef.current) {
      rearWingRef.current.rotation.x = THREE.MathUtils.lerp(
        rearWingRef.current.rotation.x,
        drsOpen ? -0.35 : 0,
        0.1
      );
    }
  });

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: teamColor,
    roughness: 0.2,
    metalness: 0.8,
    wireframe: wireframe
  });

  const carbonMaterial = new THREE.MeshStandardMaterial({
    color: '#111115',
    roughness: 0.4,
    metalness: 0.6,
    wireframe: wireframe
  });

  const tyreMaterial = new THREE.MeshStandardMaterial({
    color: '#1c1c22',
    roughness: 0.9,
    metalness: 0.1
  });

  const rimMaterial = new THREE.MeshStandardMaterial({
    color: '#27F4D2',
    roughness: 0.2,
    metalness: 0.9
  });

  return (
    <group ref={carRef} position={[0, -0.2, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Nose & Body */}
      <mesh position={[0, 0.25, 0.3]} material={bodyMaterial}>
        <boxGeometry args={[0.5, 0.35, 2.4]} />
      </mesh>

      <mesh position={[0, 0.15, 1.8]} rotation={[0.15, 0, 0]} material={bodyMaterial}>
        <coneGeometry args={[0.25, 1.2, 4]} />
      </mesh>

      {/* Sidepods */}
      <mesh position={[0.45, 0.2, -0.2]} material={bodyMaterial}>
        <boxGeometry args={[0.35, 0.35, 1.4]} />
      </mesh>
      <mesh position={[-0.45, 0.2, -0.2]} material={bodyMaterial}>
        <boxGeometry args={[0.35, 0.35, 1.4]} />
      </mesh>

      {/* Cockpit */}
      <mesh position={[0, 0.4, 0.1]} material={carbonMaterial}>
        <torusGeometry args={[0.25, 0.04, 8, 16, Math.PI]} />
      </mesh>

      {/* Front Wing */}
      <mesh position={[0, 0.06, 2.2]} material={carbonMaterial}>
        <boxGeometry args={[1.6, 0.04, 0.35]} />
      </mesh>

      {/* Rear Wing */}
      <mesh position={[0, 0.8, -1.2]} material={bodyMaterial}>
        <boxGeometry args={[1.2, 0.05, 0.3]} />
      </mesh>
      <mesh ref={rearWingRef} position={[0, 0.88, -1.2]} material={carbonMaterial}>
        <boxGeometry args={[1.18, 0.04, 0.2]} />
      </mesh>

      {/* Wheels */}
      <group position={[0.75, 0.22, 1.3]}>
        <mesh ref={wheelFLRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.26, 0.26, 0.28, 24]} />
        </mesh>
      </group>
      <group position={[-0.75, 0.22, 1.3]}>
        <mesh ref={wheelFRRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.26, 0.26, 0.28, 24]} />
        </mesh>
      </group>
      <group position={[0.78, 0.24, -1.0]}>
        <mesh ref={wheelRLRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
        </mesh>
      </group>
      <group position={[-0.78, 0.24, -1.0]}>
        <mesh ref={wheelRRRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
        </mesh>
      </group>
    </group>
  );
};

interface Hero3DCarProps {
  activeTeamColor?: string;
}

export const Hero3DCar: React.FC<Hero3DCarProps> = ({ activeTeamColor = '#27F4D2' }) => {
  const [viewMode, setViewMode] = useState<'image' | '3d'>('image');
  const [wireframe, setWireframe] = useState(false);
  const [drsOpen, setDrsOpen] = useState(false);
  const [color, setColor] = useState(activeTeamColor);

  return (
    <div className="relative w-full h-[460px] md:h-[540px] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#0a0d14] via-[#06070a] to-[#090b10] shadow-2xl shadow-black/90 group">
      {/* Subtle Background Glow Halo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[100px] opacity-25 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: color }}
      />

      {/* 3D Canvas Background Effect (Particles & Light) */}
      <div className="absolute inset-0 pointer-events-auto">
        <Canvas className="w-full h-full">
          <PerspectiveCamera makeDefault position={[3.5, 2.0, 4.2]} fov={45} />
          <ambientLight intensity={1.4} />
          <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffffff" />
          <directionalLight position={[-10, -5, -5]} intensity={1.5} color={color} />
          <pointLight position={[0, 2, 0]} intensity={2.0} color="#27F4D2" />

          {/* R3F 3D Model when 3D view enabled */}
          {viewMode === '3d' && (
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
              <F1Car3DModel teamColor={color} wireframe={wireframe} drsOpen={drsOpen} />
            </Float>
          )}

          {/* Speed airflow particle trail in background */}
          <Sparkles count={140} scale={[7, 4, 7]} size={3.5} speed={2} color={color} />

          {viewMode === '3d' && (
            <OrbitControls
              enableZoom={true}
              maxPolarAngle={Math.PI / 2 - 0.05}
              minDistance={2.5}
              maxDistance={8}
              autoRotate={false}
            />
          )}
        </Canvas>
      </div>

      {/* High-Resolution Mercedes Formula 1 Hero Image Overlay */}
      {viewMode === 'image' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 flex flex-col items-center justify-center p-6 pointer-events-none"
        >
          {/* Top Mercedes W16 Badge */}
          <div className="absolute top-6 left-6 flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 backdrop-blur-md shadow-lg pointer-events-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-[#27F4D2] animate-ping" />
            <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">
              MERCEDES-AMG W16 E PERFORMANCE
            </span>
          </div>

          {/* Prominent Floating Mercedes F1 Car Image */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, -0.5, 0, 0.5, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="relative w-full max-w-2xl h-64 md:h-80 flex items-center justify-center pointer-events-auto"
          >
            {/* Soft ground shadow & light reflection */}
            <div className="absolute bottom-2 w-4/5 h-6 rounded-full bg-cyan-500/20 blur-xl pointer-events-none" />

            <img
              src={mercedesHeroCar}
              alt="Mercedes AMG Petronas Formula One Car"
              className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-105"
            />
          </motion.div>

          {/* Bottom Specifications Pill Overlay */}
          <div className="absolute bottom-16 left-6 right-6 hidden sm:flex items-center justify-between px-5 py-2.5 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-mono pointer-events-auto">
            <div className="flex items-center space-x-2 text-slate-300">
              <Gauge className="w-4 h-4 text-[#27F4D2]" />
              <span>TOP SPEED: <strong className="text-white">355 KM/H</strong></span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>POWER UNIT: <strong className="text-white">1,020 HP HYBRID V6</strong></span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <SparkleIcon className="w-4 h-4 text-amber-400" />
              <span>CHASSIS: <strong className="text-white">CARBON MONOCOQUE</strong></span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Floating Mode Toggle Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#090b10]/95 backdrop-blur-xl border border-white/10 shadow-xl z-20">
        {/* View Mode Switcher */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('image')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
              viewMode === 'image'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <span>MERCEDES HERO VIEW</span>
          </button>

          <button
            onClick={() => setViewMode('3d')}
            className={`px-3 py-1.5 text-xs font-mono font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
              viewMode === '3d'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>INTERACTIVE 3D CANVAS</span>
          </button>
        </div>

        {/* 3D Toggles (when 3d view active) */}
        {viewMode === '3d' && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setDrsOpen(!drsOpen)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
                drsOpen
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              DRS: {drsOpen ? 'ENABLED' : 'CLOSED'}
            </button>

            <button
              onClick={() => setWireframe(!wireframe)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
                wireframe
                  ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {wireframe ? 'WIREFRAME' : 'SHADED'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
