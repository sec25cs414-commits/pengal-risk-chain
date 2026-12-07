'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Volume2, RotateCcw } from 'lucide-react';
import { LifeStageScore } from '@/types';
import { useApp } from '@/context/AppContext';

interface RiskChain3DProps {
  stages: LifeStageScore[];
  title?: string;
  compact?: boolean;
}

const BAND_HEX: Record<string, number> = {
  green: 0x0d9488, // calm teal
  amber: 0xd97706, // amber warning
  red: 0xdc2626, // red urgent
};

export default function RiskChain3D({ stages, title, compact = false }: RiskChain3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { lang, speak } = useApp();
  const [webglError, setWebglError] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const rotationTarget = useRef({ x: 0.14, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = compact ? 220 : 280;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 8.2);
    camera.lookAt(0, 0, 0);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x99f6e4, 1.4);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x14b8a6, 1.8, 25);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    const chainGroup = new THREE.Group();
    scene.add(chainGroup);

    // 5 life-stage 3D nodes in a gentle wave arc
    const positions = stages.map((_, idx) => {
      const x = (idx - 2) * 1.65;
      const y = Math.sin(idx * 0.85) * 0.45;
      const z = Math.cos(idx * 0.7) * 0.65 - 0.3;
      return new THREE.Vector3(x, y, z);
    });

    const meshes: THREE.Mesh[] = [];
    const halos: THREE.Mesh[] = [];

    stages.forEach((st, idx) => {
      const radius = 0.36 + (st.adjusted / 100) * 0.24;
      const colorHex = BAND_HEX[st.band] || 0x0d9488;
      const geo = new THREE.IcosahedronGeometry(radius, 2);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.25,
        metalness: 0.35,
        emissive: colorHex,
        emissiveIntensity: 0.28,
      });
      const sphere = new THREE.Mesh(geo, mat);
      sphere.position.copy(positions[idx]);
      chainGroup.add(sphere);
      meshes.push(sphere);

      // Orbiting wireframe ring around each stage
      const ringGeo = new THREE.TorusGeometry(radius + 0.14, 0.025, 12, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.65,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(positions[idx]);
      ring.rotation.x = Math.PI / 2.6;
      chainGroup.add(ring);
      halos.push(ring);
    });

    // Connecting tubes + carry-forward energy beads
    const beads: Array<{ mesh: THREE.Mesh; start: THREE.Vector3; end: THREE.Vector3; offset: number }> = [];
    for (let i = 0; i < positions.length - 1; i++) {
      const start = positions[i];
      const end = positions[i + 1];
      const dist = start.distanceTo(end);
      const cylGeo = new THREE.CylinderGeometry(0.045, 0.045, dist, 12);
      const cylMat = new THREE.MeshStandardMaterial({
        color: 0x2dd4bf,
        transparent: true,
        opacity: 0.55,
        emissive: 0x0d9488,
        emissiveIntensity: 0.35,
      });
      const cyl = new THREE.Mesh(cylGeo, cylMat);
      cyl.position.copy(start).add(end).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        end.clone().sub(start).normalize()
      );
      chainGroup.add(cyl);

      // Flowing carry-forward bead
      const beadGeo = new THREE.SphereGeometry(0.09, 12, 12);
      const beadMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const bead = new THREE.Mesh(beadGeo, beadMat);
      chainGroup.add(bead);
      beads.push({ mesh: bead, start, end, offset: i * 0.22 });
    }

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      chainGroup.rotation.y += (rotationTarget.current.y - chainGroup.rotation.y) * 0.06;
      chainGroup.rotation.x += (rotationTarget.current.x - chainGroup.rotation.x) * 0.06;
      chainGroup.position.y = Math.sin(t * 1.1) * 0.08;

      meshes.forEach((m, idx) => {
        m.rotation.y = t * 0.45 + idx;
        halos[idx].rotation.z = t * 0.7 * (idx % 2 === 0 ? 1 : -1);
      });

      beads.forEach((b) => {
        const progress = (t * 0.55 + b.offset) % 1;
        b.mesh.position.lerpVectors(b.start, b.end, progress);
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      const h = compact ? 220 : 280;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [stages, compact]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotationTarget.current = { x: 0.14 + ny * 0.45, y: nx * 0.65 };
  };

  const resetCamera = () => {
    rotationTarget.current = { x: 0.14, y: 0 };
    setHoveredIdx(null);
  };

  const listenSummary = () => {
    const highest = [...stages].sort((a, b) => b.adjusted - a.adjusted)[0];
    const msg =
      lang === 'ta'
        ? `ஐந்து வாழ்க்கைப் பருவ இடர் சங்கிலி. அதிக அபாயம்: ${highest.nameTa}, மதிப்பெண் ${highest.adjusted}. முந்தைய பருவத்தின் 25 சதவீதம் அடுத்த பருவத்திற்கு தொடரும்.`
        : `Five life-stage risk chain. Highest stage is ${highest.nameEn} with score ${highest.adjusted}. Twenty-five percent of each stage carries forward.`;
    speak(msg, lang === 'ta' ? 'ta-IN' : 'en-IN');
  };

  return (
    <div className="rounded-2xl border border-teal-200 dark:border-teal-900 bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white p-4 shadow-xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
            {lang === 'ta' ? '3D இடர் சங்கிலி காட்சி' : 'Interactive 3D Risk Chain'}
          </span>
          {title && <h3 className="text-sm font-bold text-white">{title}</h3>}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={listenSummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-xs font-bold transition min-h-[36px]"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{lang === 'ta' ? 'கேளுங்கள்' : 'Listen'}</span>
          </button>
          <button
            type="button"
            onClick={resetCamera}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition"
            aria-label="Reset 3D angle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {webglError ? (
        <div className="py-8 text-center text-xs text-teal-200">
          3D WebGL preview unavailable on this browser; see stage cards below.
        </div>
      ) : (
        <div
          ref={mountRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetCamera}
          className="w-full cursor-grab active:cursor-grabbing select-none"
          aria-label="3D visualization of five life-stage risk nodes connected by carry-forward links"
        />
      )}

      {/* Stage pills below the 3D scene */}
      <div className="grid grid-cols-5 gap-1.5 mt-2">
        {stages.map((st, idx) => {
          const pillCls =
            st.band === 'red'
              ? 'bg-red-950/90 border-red-500 text-red-200'
              : st.band === 'amber'
              ? 'bg-amber-950/90 border-amber-500 text-amber-200'
              : 'bg-teal-950/90 border-teal-500 text-teal-200';
          return (
            <button
              key={st.id}
              type="button"
              onMouseEnter={() => {
                setHoveredIdx(idx);
                rotationTarget.current = { x: 0.16, y: (idx - 2) * -0.22 };
              }}
              onClick={() =>
                speak(
                  `${lang === 'ta' ? st.nameTa : st.nameEn}: ${st.adjusted} / 100`,
                  lang === 'ta' ? 'ta-IN' : 'en-IN'
                )
              }
              className={`rounded-xl border px-1.5 py-1.5 text-center transition ${pillCls} ${
                hoveredIdx === idx ? 'ring-2 ring-white scale-[1.03]' : ''
              }`}
            >
              <div className="text-[10px] font-bold truncate">
                {lang === 'ta' ? st.nameTa.split(' ')[0] : st.nameEn.split(' ')[0]}
              </div>
              <div className="text-xs font-extrabold">{st.adjusted}</div>
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-teal-200/80 mt-2 text-center">
        {lang === 'ta'
          ? 'சுட்டி அல்லது விரலால் நகர்த்தி 3D சங்கிலியைப் பார்க்கலாம் • மஞ்சள் புள்ளிகள் 25% தொடர்ச்சியைக் காட்டுகின்றன'
          : 'Move pointer/finger to tilt 3D chain • Flowing beads show 0.25× risk carried forward'}
      </p>
    </div>
  );
}
