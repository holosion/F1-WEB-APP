import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Circuit } from '../types.js';

interface GlobeProps {
  circuits: Circuit[];
  onSelectCircuit: (circuitId: string) => void;
}

// Convert lat/lng coordinates to 3D Cartesian coordinates on sphere
function latLngToVector3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return [x, y, z];
}

const EarthSphere: React.FC<{
  circuits: Circuit[];
  onSelectCircuit: (circuitId: string) => void;
}> = ({ circuits, onSelectCircuit }) => {
  const globeRef = useRef<THREE.Group>(null!);
  const [hoveredCircuit, setHoveredCircuit] = useState<Circuit | null>(null);

  // Slow ambient rotation of Earth Globe
  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.08;
    }
  });

  const sphereRadius = 2.2;

  return (
    <group ref={globeRef}>
      {/* Globe Wireframe Body */}
      <mesh>
        <sphereGeometry args={[sphereRadius, 36, 36]} />
        <meshStandardMaterial
          color="#0b132b"
          roughness={0.8}
          metalness={0.2}
          wireframe={false}
        />
      </mesh>

      {/* Grid Lines Overlay */}
      <mesh scale={[1.002, 1.002, 1.002]}>
        <sphereGeometry args={[sphereRadius, 24, 24]} />
        <meshBasicMaterial color="#1e293b" wireframe={true} transparent opacity={0.4} />
      </mesh>

      {/* Glowing Atmosphere Outer Halo */}
      <mesh scale={[1.12, 1.12, 1.12]}>
        <sphereGeometry args={[sphereRadius, 32, 32]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.08} side={THREE.BackSide} />
      </mesh>

      {/* Circuit Hot-Pin Markers */}
      {circuits.map((circuit) => {
        const [x, y, z] = latLngToVector3(circuit.coordinates.lat, circuit.coordinates.lng, sphereRadius + 0.05);

        return (
          <group key={circuit.id} position={[x, y, z]}>
            {/* Glowing Pin Point */}
            <mesh
              onClick={() => onSelectCircuit(circuit.id)}
              onPointerOver={() => setHoveredCircuit(circuit)}
              onPointerOut={() => setHoveredCircuit(null)}
            >
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshBasicMaterial color="#ef4444" />
            </mesh>

            {/* Pulsing Outer Ring */}
            <mesh scale={[1.8, 1.8, 1.8]}>
              <ringGeometry args={[0.05, 0.08, 16]} />
              <meshBasicMaterial color="#f87171" side={THREE.DoubleSide} transparent opacity={0.6} />
            </mesh>

            {/* Hover Tooltip Card */}
            {hoveredCircuit?.id === circuit.id && (
              <Html distanceFactor={10} position={[0, 0.15, 0]}>
                <div className="bg-slate-900/90 text-white p-3 rounded-xl border border-red-500/50 shadow-2xl backdrop-blur-md w-48 text-xs font-mono pointer-events-none animate-in fade-in duration-150">
                  <div className="flex items-center space-x-1.5 text-red-400 font-bold mb-1">
                    <span>{circuit.flag}</span>
                    <span>{circuit.name}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] mb-1">{circuit.location}</p>
                  <div className="flex justify-between text-slate-400 text-[10px] border-t border-slate-800 pt-1">
                    <span>LENGTH:</span>
                    <span className="text-white font-semibold">{circuit.lengthKm} KM</span>
                  </div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
};

export const GlobeCircuits: React.FC<GlobeProps> = ({ circuits, onSelectCircuit }) => {
  return (
    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden border border-white/10 bg-[#090b10] shadow-2xl shadow-black/80">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5.8]} fov={45} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={2.0} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#ef4444" />

        <EarthSphere circuits={circuits} onSelectCircuit={onSelectCircuit} />

        <Sparkles count={80} scale={[8, 8, 8]} size={2} speed={0.5} color="#ef4444" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
        />
      </Canvas>

      {/* Overlay Banner */}
      <div className="absolute top-4 left-4 p-3 rounded-2xl bg-[#090b10]/90 backdrop-blur-xl border border-white/10 pointer-events-none">
        <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest flex items-center space-x-2">
          <span>GLOBAL F1 CIRCUITS GLOBE</span>
        </h4>
        <p className="text-[11px] text-slate-400 font-sans mt-0.5">
          Drag globe to rotate • Click pin to inspect circuit
        </p>
      </div>
    </div>
  );
};
