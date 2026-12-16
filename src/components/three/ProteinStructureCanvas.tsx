"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

export function ProteinStructureCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const w = container.clientWidth || 340;
    const h = container.clientHeight || 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0.2, 6.4);

    const proteinGroup = new THREE.Group();
    scene.add(proteinGroup);

    // Educational double-helix / protein fold curve with C-alpha nodes and contact edges
    const pointsA: THREE.Vector3[] = [];
    const pointsB: THREE.Vector3[] = [];
    const residueCount = 26;

    for (let i = 0; i < residueCount; i++) {
      const t = i / (residueCount - 1);
      const angle = t * Math.PI * 4.2;
      const y = (t - 0.5) * 4.1;
      const r = 1.05 + Math.sin(t * Math.PI) * 0.25;
      pointsA.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      pointsB.push(
        new THREE.Vector3(
          Math.cos(angle + Math.PI) * r * 0.85,
          y,
          Math.sin(angle + Math.PI) * r * 0.85
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(pointsA);
    const tubeGeoA = new THREE.TubeGeometry(curveA, 72, 0.055, 12, false);
    const tubeMatA = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.85,
    });
    proteinGroup.add(new THREE.Mesh(tubeGeoA, tubeMatA));

    const curveB = new THREE.CatmullRomCurve3(pointsB);
    const tubeGeoB = new THREE.TubeGeometry(curveB, 72, 0.045, 12, false);
    const tubeMatB = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.72,
    });
    proteinGroup.add(new THREE.Mesh(tubeGeoB, tubeMatB));

    const residueGeo = new THREE.SphereGeometry(0.1, 14, 14);
    const contactPositions: number[] = [];

    pointsA.forEach((pt, idx) => {
      const mat = new THREE.MeshBasicMaterial({
        color: idx % 3 === 0 ? 0x3b82f6 : 0x22d3ee,
      });
      const sphere = new THREE.Mesh(residueGeo, mat);
      sphere.position.copy(pt);
      proteinGroup.add(sphere);

      if (idx % 2 === 0 && pointsB[idx]) {
        const bPt = pointsB[idx];
        contactPositions.push(pt.x, pt.y, pt.z, bPt.x, bPt.y, bPt.z);
        const bSphere = new THREE.Mesh(
          residueGeo,
          new THREE.MeshBasicMaterial({ color: 0xa78bfa })
        );
        bSphere.scale.setScalar(0.8);
        bSphere.position.copy(bPt);
        proteinGroup.add(bSphere);
      }
    });

    const contactGeo = new THREE.BufferGeometry();
    contactGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(contactPositions, 3)
    );
    const contactMat = new THREE.LineBasicMaterial({
      color: theme === "dark" ? 0x94a3b8 : 0x475569,
      transparent: true,
      opacity: 0.4,
    });
    proteinGroup.add(new THREE.LineSegments(contactGeo, contactMat));

    let pointerOffset = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerOffset.x = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      pointerOffset.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const nw = container.clientWidth || 340;
      const nh = container.clientHeight || 300;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    ro.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      if (!visible || !renderer) return;
      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        proteinGroup.rotation.y = t * 0.35 + pointerOffset.x;
        proteinGroup.rotation.x +=
          (pointerOffset.y - proteinGroup.rotation.x) * 0.05;
      }
      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      proteinGroup.rotation.y = 0.5;
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      window.cancelAnimationFrame(raf);
      container.removeEventListener("pointermove", onPointerMove);
      io.disconnect();
      ro.disconnect();
      tubeGeoA.dispose();
      tubeMatA.dispose();
      tubeGeoB.dispose();
      tubeMatB.dispose();
      residueGeo.dispose();
      contactGeo.dispose();
      contactMat.dispose();
      renderer?.dispose();
    };
  }, [prefersReducedMotion, theme]);

  if (fallback) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-cyan-500/20 bg-slate-900/40 p-4 text-center">
        <p className="font-mono text-xs text-slate-400">
          Decorative 3D Protein Backbone Illustration
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Decorative 3D protein structure graph illustration"
      className="h-[270px] w-full sm:h-[310px]"
    />
  );
}
