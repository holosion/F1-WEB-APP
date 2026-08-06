import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html, Sparkles, Line, Text } from '@react-three/drei';
import * as THREE from 'three';
import { Circuit, Corner } from '../types.js';
import { Play, Pause, Camera, Eye, Zap, Flame, ShieldAlert, ChevronRight, Info } from 'lucide-react';

interface Circuit3DProps {
  circuit: Circuit;
  onSelectCorner?: (corner: Corner) => void;
}

const TrackMesh: React.FC<{
  points: Array<{ x: number; y: number; z: number; speed: number }>;
  showHeatmap: boolean;
}> = ({ points, showHeatmap }) => {
  const linePoints = points.map(p => new THREE.Vector3(p.x, p.y, p.z));

  return (
    <group>
      {/* Track Base Ribbon */}
      <Line
        points={linePoints}
        color={showHeatmap ? '#f59e0b' : '#3b82f6'}
        lineWidth={6}
        dashed={false}
      />
      {/* Outer Glowing Curb */}
      <Line
        points={linePoints}
        color="#ef4444"
        lineWidth={2}
        dashed={true}
        dashSize={0.2}
        gapSize={0.2}
      />
    </group>
  );
};

const AnimatedCars: React.FC<{
  points: Array<{ x: number; y: number; z: number; speed: number }>;
  isRacing: boolean;
}> = ({ points, isRacing }) => {
  const car1Ref = useRef<THREE.Group>(null!);
  const car2Ref = useRef<THREE.Group>(null!);
  const progress1 = useRef(0);
  const progress2 = useRef(0.08);

  useFrame((_, delta) => {
    if (!isRacing || points.length === 0) return;

    progress1.current = (progress1.current + delta * 0.12) % 1;
    progress2.current = (progress2.current + delta * 0.118) % 1;

    const idx1 = Math.floor(progress1.current * points.length);
    const idx2 = Math.floor(progress2.current * points.length);

    const pt1 = points[idx1];
    const pt2 = points[idx2];

    if (pt1 && car1Ref.current) {
      car1Ref.current.position.set(pt1.x, pt1.y + 0.1, pt1.z);
    }
    if (pt2 && car2Ref.current) {
      car2Ref.current.position.set(pt2.x, pt2.y + 0.1, pt2.z);
    }
  });

  return (
    <group>
      {/* Car 1 (Verstappen - Red Bull Blue) */}
      <group ref={car1Ref}>
        <mesh>
          <boxGeometry args={[0.25, 0.1, 0.45]} />
          <meshStandardMaterial color="#3671C6" metalness={0.8} roughness={0.2} />
        </mesh>
        <pointLight color="#3671C6" intensity={3} distance={1.2} />
      </group>

      {/* Car 2 (Norris - McLaren Papaya Orange) */}
      <group ref={car2Ref}>
        <mesh>
          <boxGeometry args={[0.25, 0.1, 0.45]} />
          <meshStandardMaterial color="#FF8000" metalness={0.8} roughness={0.2} />
        </mesh>
        <pointLight color="#FF8000" intensity={3} distance={1.2} />
      </group>
    </group>
  );
};

export const Circuit3DExperience: React.FC<Circuit3DProps> = ({ circuit }) => {
  const [selectedCorner, setSelectedCorner] = useState<Corner | null>(null);
  const [isRacing, setIsRacing] = useState(true);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [cameraMode, setCameraMode] = useState<'FREE' | 'HELICOPTER' | 'CORNER'>('FREE');

  const cornerHotspots = circuit.corners || [];
  const trackPoints = circuit.trackPoints || [];

  return (
    <div className="space-y-6">
      {/* Header Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#090b10] border border-white/10 shadow-2xl shadow-black/80">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xl">{circuit.flag}</span>
            <h2 className="text-lg font-bold text-white font-mono">{circuit.name}</h2>
            <span className="px-2 py-0.5 rounded bg-red-600/20 text-red-400 font-mono text-xs border border-red-500/30">
              3D INTERACTIVE EXPERIENCE
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            {circuit.location}, {circuit.country} • {circuit.cornersCount} CORNERS • {circuit.drsZonesCount} DRS ZONES
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Race Simulation Toggle */}
          <button
            onClick={() => setIsRacing(!isRacing)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
              isRacing
                ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {isRacing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRacing ? 'PAUSE CARS' : 'RUN REPLAY'}</span>
          </button>

          {/* Speed Heatmap Overlay Toggle */}
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono rounded-lg border transition-all ${
              showHeatmap
                ? 'bg-amber-600/20 text-amber-400 border-amber-500/50'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>SPEED HEATMAP</span>
          </button>

          {/* Camera View Switcher */}
          <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setCameraMode('FREE')}
              className={`px-2.5 py-1 text-xs font-mono rounded ${
                cameraMode === 'FREE' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              ORBIT
            </button>
            <button
              onClick={() => setCameraMode('HELICOPTER')}
              className={`px-2.5 py-1 text-xs font-mono rounded ${
                cameraMode === 'HELICOPTER' ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              TOP-DOWN
            </button>
          </div>
        </div>
      </div>

      {/* Main 3D Canvas Stage */}
      <div className="relative w-full h-[520px] rounded-3xl overflow-hidden border border-white/10 bg-[#06070a] shadow-2xl shadow-black/90">
        <Canvas>
          <PerspectiveCamera
            makeDefault
            position={
              cameraMode === 'HELICOPTER' ? [0, 8, 0.1] : [4.5, 3.2, 5.5]
            }
            fov={45}
          />
          <ambientLight intensity={1.5} />
          <directionalLight position={[10, 15, 10]} intensity={2.0} color="#ffffff" />
          <pointLight position={[0, 5, 0]} intensity={1.5} color="#ef4444" />

          {/* Track Ribbon */}
          <TrackMesh points={trackPoints} showHeatmap={showHeatmap} />

          {/* Animated F1 Cars */}
          <AnimatedCars points={trackPoints} isRacing={isRacing} />

          {/* Corner Interactive Hotspots */}
          {cornerHotspots.map((corner) => (
            <group key={corner.number} position={[corner.x * 4, corner.y * 4, corner.z * 4]}>
              <mesh onClick={() => setSelectedCorner(corner)}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial
                  color={selectedCorner?.number === corner.number ? '#22c55e' : '#ef4444'}
                  emissive={selectedCorner?.number === corner.number ? '#16a34a' : '#dc2626'}
                  emissiveIntensity={0.8}
                />
              </mesh>
              <Html distanceFactor={12} position={[0, 0.25, 0]}>
                <button
                  onClick={() => setSelectedCorner(corner)}
                  className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-slate-900/90 text-white border border-red-500/60 shadow-lg hover:scale-110 transition-transform whitespace-nowrap"
                >
                  T{corner.number}: {corner.name}
                </button>
              </Html>
            </group>
          ))}

          <Sparkles count={100} scale={[10, 5, 10]} size={2} speed={0.4} color="#ef4444" />

          <OrbitControls
            enableZoom={true}
            maxPolarAngle={cameraMode === 'HELICOPTER' ? Math.PI / 2.2 : Math.PI / 2.05}
            minDistance={2}
            maxDistance={12}
          />
        </Canvas>

        {/* Legend Overlay */}
        <div className="absolute bottom-4 left-4 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-xs font-mono text-slate-300 space-y-1">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span>VERSTAPPEN (#1)</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span>NORRIS (#4)</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <span>CORNER TELEMETRY PIN</span>
          </div>
        </div>
      </div>

      {/* Corner Telemetry Inspector Modal / Card */}
      {selectedCorner ? (
        <div className="p-5 rounded-2xl bg-slate-900 border border-red-500/40 shadow-xl space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-1 rounded bg-red-600 text-white font-mono font-bold text-sm">
                TURN {selectedCorner.number}
              </span>
              <h3 className="text-lg font-bold text-white font-mono">{selectedCorner.name}</h3>
            </div>
            <button
              onClick={() => setSelectedCorner(null)}
              className="text-slate-400 hover:text-white font-mono text-xs"
            >
              CLOSE ✕
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">ENTRY SPEED</span>
              <span className="text-emerald-400 font-bold text-lg">{selectedCorner.entrySpeedKmh} KM/H</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">EXIT SPEED</span>
              <span className="text-cyan-400 font-bold text-lg">{selectedCorner.exitSpeedKmh} KM/H</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">BRAKING POINT</span>
              <span className="text-red-400 font-bold text-lg">{selectedCorner.brakingPointMeters} METERS</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">GEAR & THROTTLE</span>
              <span className="text-amber-400 font-bold text-lg">
                GEAR {selectedCorner.recommendedGear} • {selectedCorner.throttlePercentage}%
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center text-xs font-mono text-slate-400">
          Click any corner hotspot (e.g. T1 Sainte Dévote or T6 Hairpin) on the 3D track above to inspect corner entry speed, braking point, and gear telemetry.
        </div>
      )}
    </div>
  );
};
