"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  WORLD_COASTLINE_RINGS,
  WORLD_COUNTRY_BORDERS,
  WORLD_LAND_DOTS,
} from "@/lib/world-map-data";

/**
 * Convert geographic [lon, lat] (degrees) to right-handed 3D Cartesian coordinates:
 * - +Y = North Pole
 * - lon = 0° (London/Africa) faces +Z
 * - East (+lon, e.g. Riyadh/Asia) goes +X (right)
 * - West (-lon, e.g. USA/Americas) goes -X (left)
 */
function lonLatToVec3(lonDeg: number, latDeg: number, radius: number): THREE.Vector3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return new THREE.Vector3(
    radius * cosLat * Math.sin(lon),
    radius * Math.sin(lat),
    radius * cosLat * Math.cos(lon),
  );
}

interface GlobalHub {
  name: string;
  lon: number;
  lat: number;
  primary?: boolean;
}

const GLOBAL_HUBS: GlobalHub[] = [
  { name: "Wyoming HQ", lon: -107.3, lat: 43.1, primary: true },
  { name: "New York", lon: -74.0, lat: 40.7 },
  { name: "São Paulo", lon: -46.6, lat: -23.5 },
  { name: "London", lon: -0.1, lat: 51.5, primary: true },
  { name: "Frankfurt", lon: 8.7, lat: 50.1 },
  { name: "Cairo", lon: 31.2, lat: 30.0 },
  { name: "Riyadh", lon: 46.7, lat: 24.7, primary: true },
  { name: "Kuwait City", lon: 48.0, lat: 29.4, primary: true },
  { name: "Dubai", lon: 55.3, lat: 25.2, primary: true },
  { name: "Singapore", lon: 103.8, lat: 1.35 },
  { name: "Tokyo", lon: 139.7, lat: 35.7 },
];

// Great-circle corridors connecting HQ (Wyoming) & Global Talent/Venture Hubs
const FLIGHT_ROUTES: [number, number, boolean][] = [
  [0, 1, true],   // Wyoming HQ -> New York
  [1, 3, true],   // New York -> London
  [3, 4, false],  // London -> Frankfurt
  [3, 5, false],  // London -> Cairo
  [5, 6, true],   // Cairo -> Riyadh
  [6, 7, true],   // Riyadh -> Kuwait City
  [7, 8, true],   // Kuwait City -> Dubai
  [4, 8, false],  // Frankfurt -> Dubai
  [8, 9, true],   // Dubai -> Singapore
  [9, 10, false], // Singapore -> Tokyo
  [1, 2, false],  // New York -> São Paulo
];

function buildPolylineSegments(polylines: [number, number][][], radius: number): THREE.BufferGeometry {
  const positions: number[] = [];
  for (const ring of polylines) {
    for (let i = 0; i < ring.length - 1; i++) {
      const [lonA, latA] = ring[i];
      const [lonB, latB] = ring[i + 1];
      // Skip antimeridian wrap jumps
      if (Math.abs(lonA - lonB) > 90) continue;
      const a = lonLatToVec3(lonA, latA, radius);
      const b = lonLatToVec3(lonB, latB, radius);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geom;
}

function buildGraticuleGeometry(radius: number): THREE.BufferGeometry {
  const positions: number[] = [];
  // Parallels of latitude (-60° to +60° every 30°)
  for (const lat of [-60, -30, 0, 30, 60]) {
    const steps = 90;
    for (let s = 0; s < steps; s++) {
      const lon1 = -180 + (s / steps) * 360;
      const lon2 = -180 + ((s + 1) / steps) * 360;
      const a = lonLatToVec3(lon1, lat, radius);
      const b = lonLatToVec3(lon2, lat, radius);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  // Meridians of longitude (every 30°)
  for (let lon = -180; lon < 180; lon += 30) {
    const steps = 60;
    for (let s = 0; s < steps; s++) {
      const lat1 = -75 + (s / steps) * 150;
      const lat2 = -75 + ((s + 1) / steps) * 150;
      const a = lonLatToVec3(lon, lat1, radius);
      const b = lonLatToVec3(lon, lat2, radius);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  return geom;
}

interface DragState {
  dragging: boolean;
  lastX: number;
  lastY: number;
  rotY: number;
  rotX: number;
  velY: number;
}

function RealWorldBrandGlobe({ dragRef }: { dragRef: React.RefObject<DragState> }) {
  const globeGroupRef = useRef<THREE.Group>(null);
  const landMeshRef = useRef<THREE.InstancedMesh>(null);
  const pulseRingsRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Group>(null);

  const R = 1.62;

  // 1. Real Continent Coastlines + Country Borders + Cartographic Graticule
  const { coastlineGeom, borderGeom, graticuleGeom } = useMemo(() => {
    return {
      coastlineGeom: buildPolylineSegments(WORLD_COASTLINE_RINGS, R + 0.008),
      borderGeom: buildPolylineSegments(WORLD_COUNTRY_BORDERS, R + 0.005),
      graticuleGeom: buildGraticuleGeometry(R + 0.002),
    };
  }, [R]);

  // 2. Real Continental Landmass Dots (2,376 dots strictly on continents)
  const landDotTransforms = useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return WORLD_LAND_DOTS.map(([lon, lat]) => {
      const pos = lonLatToVec3(lon, lat, R + 0.006);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return { pos, quat };
    });
  }, [R]);

  useLayoutEffect(() => {
    const mesh = landMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    landDotTransforms.forEach((item, idx) => {
      dummy.position.copy(item.pos);
      dummy.quaternion.copy(item.quat);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [landDotTransforms]);

  // 3. Hub 3D Coordinates & Surface Orientations
  const hubs3D = useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return GLOBAL_HUBS.map((hub) => {
      const pos = lonLatToVec3(hub.lon, hub.lat, R + 0.014);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return { ...hub, pos, quat };
    });
  }, [R]);

  // 4. Great-Circle Flight Arcs + Traveling Signal Curves
  const flightArcs = useMemo(() => {
    return FLIGHT_ROUTES.map(([fromIdx, toIdx, isGold]) => {
      const start = lonLatToVec3(GLOBAL_HUBS[fromIdx].lon, GLOBAL_HUBS[fromIdx].lat, R + 0.012);
      const end = lonLatToVec3(GLOBAL_HUBS[toIdx].lon, GLOBAL_HUBS[toIdx].lat, R + 0.012);
      const chord = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(R + 0.14 + chord * 0.22);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(56);
      const segPositions: number[] = [];
      for (let i = 0; i < pts.length - 1; i++) {
        segPositions.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.Float32BufferAttribute(segPositions, 3));
      return { curve, geom, isGold };
    });
  }, [R]);

  useEffect(() => {
    return () => {
      coastlineGeom.dispose();
      borderGeom.dispose();
      graticuleGeom.dispose();
      flightArcs.forEach((a) => a.geom.dispose());
    };
  }, [coastlineGeom, borderGeom, graticuleGeom, flightArcs]);

  useFrame((state, delta) => {
    const d = dragRef.current;
    if (!d.dragging) {
      // Gentle continuous eastward spin + drag momentum decay
      d.rotY += delta * 0.11 + d.velY;
      d.velY *= 0.93;
      // Smoothly ease tilt toward ideal Northern/MENA viewing angle (+0.28 rad)
      d.rotX += (0.26 - d.rotX) * 0.04;
    }

    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y = d.rotY;
      globeGroupRef.current.rotation.x = d.rotX;
    }

    // Animate expanding radar rings on primary hubs
    const t = state.clock.elapsedTime;
    if (pulseRingsRef.current) {
      pulseRingsRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.7 + idx * 0.25) % 1;
        const s = 1 + phase * 2.4;
        child.scale.set(s, s, 1);
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - phase) * 0.85;
      });
    }

    // Animate traveling data packets along great-circle flight routes
    if (packetsRef.current) {
      packetsRef.current.children.forEach((child, idx) => {
        const arc = flightArcs[idx];
        if (!arc) return;
        const progress = (t * (0.28 + (idx % 3) * 0.07) + idx * 0.17) % 1;
        const pt = arc.curve.getPointAt(progress);
        child.position.copy(pt);
      });
    }
  });

  return (
    <group>
      {/* Subtle Outer Atmospheric Halo Ring (Static relative to camera) */}
      <mesh>
        <ringGeometry args={[R * 1.015, R * 1.032, 96]} />
        <meshBasicMaterial color="#6A3796" transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>

      <group ref={globeGroupRef}>
        {/* Deep Official Aubergine Ocean Sphere */}
        <mesh>
          <sphereGeometry args={[R, 64, 64]} />
          <meshStandardMaterial
            color="#190F26"
            roughness={0.82}
            metalness={0.12}
            emissive="#120A1C"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Cartographic 30° Latitude / Longitude Graticule */}
        <lineSegments geometry={graticuleGeom}>
          <lineBasicMaterial color="#312046" transparent opacity={0.55} />
        </lineSegments>

        {/* Real Continental Landmass Dot-Matrix (2,376 Land-Only Dots) */}
        <instancedMesh
          ref={landMeshRef}
          args={[undefined, undefined, landDotTransforms.length]}
        >
          <circleGeometry args={[0.0135, 6]} />
          <meshBasicMaterial color="#C9A6EA" transparent opacity={0.78} />
        </instancedMesh>

        {/* Real Sovereign Country Borders */}
        <lineSegments geometry={borderGeom}>
          <lineBasicMaterial color="#6A3796" transparent opacity={0.5} />
        </lineSegments>

        {/* Real World Continent Coastlines (Crisp Official Hamzah Lavender) */}
        <lineSegments geometry={coastlineGeom}>
          <lineBasicMaterial color="#B996D6" transparent opacity={0.92} />
        </lineSegments>

        {/* Great-Circle Flight Arcs (Official Brand Gold #FFB951 & Lavender #A76FD9) */}
        {flightArcs.map((arc, idx) => (
          <lineSegments key={idx} geometry={arc.geom}>
            <lineBasicMaterial
              color={arc.isGold ? "#FFB951" : "#A76FD9"}
              transparent
              opacity={arc.isGold ? 0.82 : 0.55}
            />
          </lineSegments>
        ))}

        {/* Traveling Signal Packets Along Great-Circle Arcs */}
        <group ref={packetsRef}>
          {flightArcs.map((arc, idx) => (
            <mesh key={idx}>
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshBasicMaterial color={arc.isGold ? "#FFE2B3" : "#E2CDF5"} />
            </mesh>
          ))}
        </group>

        {/* 11 Real Global Hub Beacons */}
        {hubs3D.map((hub) => (
          <mesh key={hub.name} position={hub.pos} quaternion={hub.quat}>
            <circleGeometry args={[hub.primary ? 0.032 : 0.022, 16]} />
            <meshBasicMaterial color={hub.primary ? "#FFB951" : "#FFFFFF"} />
          </mesh>
        ))}

        {/* Animated Radar Pulse Rings on Primary Hubs (Wyoming, London, Riyadh, Kuwait, Dubai) */}
        <group ref={pulseRingsRef}>
          {hubs3D
            .filter((h) => h.primary)
            .map((hub) => (
              <mesh key={`${hub.name}-pulse`} position={hub.pos} quaternion={hub.quat}>
                <ringGeometry args={[0.036, 0.048, 24]} />
                <meshBasicMaterial
                  color="#FFB951"
                  transparent
                  opacity={0.8}
                  side={THREE.DoubleSide}
                />
              </mesh>
            ))}
        </group>
      </group>
    </group>
  );
}

export default function GlobalEcosystemCanvas() {
  // Start centered around 25°E (Europe, Mediterranean, Egypt, Saudi Arabia, Kuwait, UAE, Africa)
  const dragRef = useRef<DragState>({
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotY: -0.44,
    rotX: 0.26,
    velY: 0,
  });

  return (
    <div
      role="img"
      aria-label="Interactive 3D world map showing Hamzah LLC global hubs across North America, Europe, GCC, MENA, and Asia"
      className="h-full w-full cursor-grab select-none touch-none active:cursor-grabbing"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        dragRef.current.dragging = true;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        dragRef.current.velY = 0;
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.dragging) return;
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        const deltaY = dx * 0.0065;
        dragRef.current.rotY += deltaY;
        dragRef.current.velY = deltaY * 0.35;
        dragRef.current.rotX = Math.max(
          -0.55,
          Math.min(0.65, dragRef.current.rotX + dy * 0.005),
        );
      }}
      onPointerUp={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
        dragRef.current.dragging = false;
      }}
      onPointerCancel={() => {
        dragRef.current.dragging = false;
      }}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.45], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.55} />
        <directionalLight position={[4, 3, 5]} intensity={1.35} color="#F6F1FB" />
        <directionalLight position={[-4, -2, 2]} intensity={0.65} color="#A76FD9" />
        <RealWorldBrandGlobe dragRef={dragRef} />
      </Canvas>
    </div>
  );
}
