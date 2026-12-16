"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "../ThemeProvider";

interface SignalPulse {
  from: THREE.Vector3;
  to: THREE.Vector3;
  progress: number;
  speed: number;
  mesh: THREE.Mesh;
}

export function NeuralNetworkCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [webglError, setWebglError] = useState(false);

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
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Layered neural topology: [input, hidden1, hidden2, hidden3, output]
    const layerConfig = [
      { x: -2.7, count: 5, spreadY: 2.4, color: 0x3b82f6 },
      { x: -1.35, count: 7, spreadY: 3.1, color: 0x06b6d4 },
      { x: 0.0, count: 8, spreadY: 3.4, color: 0x38bdf8 },
      { x: 1.35, count: 6, spreadY: 2.8, color: 0x8b5cf6 },
      { x: 2.7, count: 4, spreadY: 2.0, color: 0xa855f7 },
    ];

    const layers: THREE.Vector3[][] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.085, 18, 18);
    const haloGeometry = new THREE.SphereGeometry(0.16, 16, 16);

    layerConfig.forEach((layer, lIdx) => {
      const nodes: THREE.Vector3[] = [];
      for (let i = 0; i < layer.count; i++) {
        const t = layer.count === 1 ? 0.5 : i / (layer.count - 1);
        const y = (t - 0.5) * layer.spreadY + Math.sin(i * 1.3 + lIdx) * 0.12;
        const z = Math.cos(i * 1.7 + lIdx * 0.9) * 0.95;
        const pos = new THREE.Vector3(layer.x, y, z);
        nodes.push(pos);

        const mat = new THREE.MeshBasicMaterial({ color: layer.color });
        const node = new THREE.Mesh(nodeGeometry, mat);
        node.position.copy(pos);
        networkGroup.add(node);

        const haloMat = new THREE.MeshBasicMaterial({
          color: layer.color,
          transparent: true,
          opacity: theme === "dark" ? 0.22 : 0.16,
        });
        const halo = new THREE.Mesh(haloGeometry, haloMat);
        halo.position.copy(pos);
        networkGroup.add(halo);
      }
      layers.push(nodes);
    });

    // Connect consecutive layers
    const linePositions: number[] = [];
    const edgePairs: Array<{ from: THREE.Vector3; to: THREE.Vector3 }> = [];

    for (let l = 0; l < layers.length - 1; l++) {
      const curr = layers[l];
      const next = layers[l + 1];
      curr.forEach((a, i) => {
        next.forEach((b, j) => {
          if ((i + j) % 2 === 0 || Math.abs(a.y - b.y) < 1.55) {
            linePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
            edgePairs.push({ from: a, to: b });
          }
        });
      });
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const lineMat = new THREE.LineBasicMaterial({
      color: theme === "dark" ? 0x38bdf8 : 0x2563eb,
      transparent: true,
      opacity: theme === "dark" ? 0.26 : 0.22,
    });
    const edges = new THREE.LineSegments(lineGeo, lineMat);
    networkGroup.add(edges);

    // Traveling glowing signal pulses along edges
    const pulseCount = 18;
    const pulseGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const pulses: SignalPulse[] = [];

    for (let i = 0; i < pulseCount && edgePairs.length > 0; i++) {
      const edge = edgePairs[(i * 7) % edgePairs.length];
      const pulseMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x22d3ee : 0xa78bfa,
      });
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      mesh.position.copy(edge.from);
      networkGroup.add(mesh);
      pulses.push({
        from: edge.from,
        to: edge.to,
        progress: Math.random(),
        speed: 0.0055 + Math.random() * 0.006,
        mesh,
      });
    }

    // Subtle ambient orbital ring
    const ringGeo = new THREE.TorusGeometry(3.45, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.16,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.36;
    networkGroup.add(ring);

    const mouse = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.x = THREE.MathUtils.clamp(nx, -1, 1);
      mouse.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        const targetRotY = mouse.x * 0.36 + Math.sin(t * 0.35) * 0.18;
        const targetRotX = mouse.y * 0.22 + Math.cos(t * 0.28) * 0.08;
        networkGroup.rotation.y += (targetRotY - networkGroup.rotation.y) * 0.05;
        networkGroup.rotation.x += (targetRotX - networkGroup.rotation.x) * 0.05;
        ring.rotation.z = t * 0.15;

        pulses.forEach((p) => {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            const nextEdge =
              edgePairs[Math.floor(Math.random() * edgePairs.length)];
            if (nextEdge) {
              p.from = nextEdge.from;
              p.to = nextEdge.to;
            }
          }
          p.mesh.position.lerpVectors(p.from, p.to, p.progress);
        });
      }

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      networkGroup.rotation.y = 0.25;
      networkGroup.rotation.x = 0.1;
      renderer.render(scene, camera);
    } else {
      animate();
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
      resizeObserver.disconnect();
      nodeGeometry.dispose();
      haloGeometry.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      pulseGeo.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer?.dispose();
    };
  }, [prefersReducedMotion, theme]);

  if (webglError) {
    return (
      <div className="flex h-full min-h-[320px] items-center justify-center rounded-2xl border border-cyan-500/20 bg-slate-900/40 p-6 text-center">
        <p className="font-mono text-xs text-slate-400">
          Interactive 3D Neural Network Topology
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D neural network visualization"
      className="h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[400px] lg:h-[440px]"
    />
  );
}
