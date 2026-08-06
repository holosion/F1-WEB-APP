import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sparkles, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

interface CarProps {
  teamColor: string;
  wireframe: boolean;
  drsOpen: boolean;
}

const F1CarModel: React.FC<CarProps> = ({ teamColor, wireframe, drsOpen }) => {
  const carRef = useRef<THREE.Group>(null!);
  const frontWingRef = useRef<THREE.Mesh>(null!);
  const rearWingRef = useRef<THREE.Mesh>(null!);
  const wheelFLRef = useRef<THREE.Mesh>(null!);
  const wheelFRRef = useRef<THREE.Mesh>(null!);
  const wheelRLRef = useRef<THREE.Mesh>(null!);
  const wheelRRRef = useRef<THREE.Mesh>(null!);

  // Animate wheel spinning and subtle body floating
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
    color: '#d4af37', // Gold rim accent
    roughness: 0.2,
    metalness: 0.9
  });

  const glowMaterial = new THREE.MeshBasicMaterial({
    color: teamColor,
    wireframe: true
  });

  return (
    <group ref={carRef} position={[0, -0.2, 0]} scale={[1.2, 1.2, 1.2]}>
      {/* Monocoque / Main Body Nose Cone */}
      <mesh position={[0, 0.25, 0.3]} material={bodyMaterial}>
        <boxGeometry args={[0.5, 0.35, 2.4]} />
      </mesh>

      {/* Tapered Front Nose */}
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

      {/* Cockpit & Halo Safety Structure */}
      <mesh position={[0, 0.4, 0.1]} material={carbonMaterial}>
        <torusGeometry args={[0.25, 0.04, 8, 16, Math.PI]} />
      </mesh>
      <mesh position={[0, 0.48, 0.35]} rotation={[Math.PI / 2, 0, 0]} material={carbonMaterial}>
        <cylinderGeometry args={[0.025, 0.025, 0.4, 8]} />
      </mesh>

      {/* Front Wing Assembly */}
      <mesh ref={frontWingRef} position={[0, 0.06, 2.2]} material={carbonMaterial}>
        <boxGeometry args={[1.6, 0.04, 0.35]} />
      </mesh>
      {/* Front Wing Endplates */}
      <mesh position={[0.8, 0.12, 2.2]} material={bodyMaterial}>
        <boxGeometry args={[0.04, 0.16, 0.4]} />
      </mesh>
      <mesh position={[-0.8, 0.12, 2.2]} material={bodyMaterial}>
        <boxGeometry args={[0.04, 0.16, 0.4]} />
      </mesh>

      {/* Rear Wing Structure */}
      <mesh position={[0, 0.6, -1.2]} material={carbonMaterial}>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
      </mesh>
      {/* Rear Wing Mainplane */}
      <mesh position={[0, 0.8, -1.2]} material={bodyMaterial}>
        <boxGeometry args={[1.2, 0.05, 0.3]} />
      </mesh>
      {/* Rear Wing DRS Flap */}
      <mesh ref={rearWingRef} position={[0, 0.88, -1.2]} material={carbonMaterial}>
        <boxGeometry args={[1.18, 0.04, 0.2]} />
      </mesh>

      {/* Wheels - Front Left */}
      <group position={[0.75, 0.22, 1.3]}>
        <mesh ref={wheelFLRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.26, 0.26, 0.28, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.16, 0.16, 0.29, 12]} />
        </mesh>
      </group>

      {/* Wheels - Front Right */}
      <group position={[-0.75, 0.22, 1.3]}>
        <mesh ref={wheelFRRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.26, 0.26, 0.28, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.16, 0.16, 0.29, 12]} />
        </mesh>
      </group>

      {/* Wheels - Rear Left */}
      <group position={[0.78, 0.24, -1.0]}>
        <mesh ref={wheelRLRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.18, 0.18, 0.35, 12]} />
        </mesh>
      </group>

      {/* Wheels - Rear Right */}
      <group position={[-0.78, 0.24, -1.0]}>
        <mesh ref={wheelRRRef} rotation={[0, 0, Math.PI / 2]} material={tyreMaterial}>
          <cylinderGeometry args={[0.28, 0.28, 0.34, 24]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={rimMaterial}>
          <cylinderGeometry args={[0.18, 0.18, 0.35, 12]} />
        </mesh>
      </group>

      {/* Underbody Floor Glow Effect */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={glowMaterial}>
        <planeGeometry args={[1.5, 3.2]} />
      </mesh>
    </group>
  );
};

interface Hero3DCarProps {
  activeTeamColor?: string;
}

export const Hero3DCar: React.FC<Hero3DCarProps> = ({ activeTeamColor = '#3671C6' }) => {
  const [wireframe, setWireframe] = useState(false);
  const [drsOpen, setDrsOpen] = useState(false);
  const [color, setColor] = useState(activeTeamColor);

  const teamPresets = [
    { name: 'Red Bull', hex: '#3671C6' },
    { name: 'Ferrari', hex: '#E80020' },
    { name: 'McLaren', hex: '#FF8000' },
    { name: 'Mercedes', hex: '#27F4D2' },
    { name: 'Aston Martin', hex: '#229971' }
  ];

  return (
    <div className="relative w-full h-[450px] md:h-[550px] rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-[#090b10] via-[#06070a] to-[#090b10] shadow-2xl shadow-black/80">
      {/* 3D Canvas */}
      <Canvas className="w-full h-full">
        <PerspectiveCamera makeDefault position={[3.5, 2.2, 4.2]} fov={45} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffffff" />
        <directionalLight position={[-10, -5, -5]} intensity={1.0} color={color} />
        <pointLight position={[0, 2, 0]} intensity={2.0} color="#ffffff" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <F1CarModel teamColor={color} wireframe={wireframe} drsOpen={drsOpen} />
        </Float>

        {/* Speed airflow particle trail */}
        <Sparkles count={120} scale={[6, 3, 6]} size={3} speed={2} color={color} />

        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minDistance={2.5}
          maxDistance={8}
          autoRotate={false}
        />
      </Canvas>

      {/* Floating Interactive Controls Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#090b10]/90 backdrop-blur-xl border border-white/10">
        {/* Livery Preset Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider hidden sm:inline">
            LIVERY:
          </span>
          <div className="flex items-center space-x-1.5">
            {teamPresets.map((team) => (
              <button
                key={team.name}
                onClick={() => setColor(team.hex)}
                title={team.name}
                className={`w-6 h-6 rounded-full border-2 transition-transform ${
                  color === team.hex ? 'scale-125 border-white shadow-lg' : 'border-transparent hover:scale-110'
                }`}
                style={{ backgroundColor: team.hex }}
              />
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setDrsOpen(!drsOpen)}
            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
              drsOpen
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50 shadow-md shadow-emerald-500/20'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            DRS: {drsOpen ? 'ENABLED (WING OPEN)' : 'CLOSED'}
          </button>

          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
              wireframe
                ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50 shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            {wireframe ? 'WIREFRAME' : 'SHADED'}
          </button>
        </div>
      </div>
    </div>
  );
};
