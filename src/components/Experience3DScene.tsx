"use client";

import { useEffect, useRef, useState } from "react";

interface OrbitNode {
  mesh: import("three").Mesh;
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
}

export function Experience3DScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isMounted = true;
    let animationFrameId = 0;
    let cleanupScene: (() => void) | null = null;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    import("three")
      .then((THREE) => {
        if (!isMounted || !mountRef.current) return;

        let renderer: import("three").WebGLRenderer;
        try {
          renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          });
        } catch {
          setWebglUnavailable(true);
          return;
        }

        const width = container.clientWidth || 380;
        const height = container.clientHeight || 340;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);

        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0.15, 6.2);

        // Lighting for 3D depth & metallic facets
        const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.8);
        scene.add(ambientLight);

        const mintLight = new THREE.PointLight(0x16f2b3, 18, 18);
        mintLight.position.set(3.2, 2.5, 3.5);
        scene.add(mintLight);

        const pinkLight = new THREE.PointLight(0xec4899, 16, 18);
        pinkLight.position.set(-3.2, -2.2, 3.0);
        scene.add(pinkLight);

        const violetLight = new THREE.DirectionalLight(0x8b5cf6, 1.4);
        violetLight.position.set(0, 4, -2);
        scene.add(violetLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const disposables: Array<{ dispose: () => void }> = [];

        // 1. Inner faceted 3D core
        const coreGeo = new THREE.IcosahedronGeometry(1.05, 0);
        const coreMat = new THREE.MeshStandardMaterial({
          color: 0x1a1443,
          emissive: 0x3b1d7a,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.78,
          flatShading: true,
        });
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        rootGroup.add(coreMesh);
        disposables.push(coreGeo, coreMat);

        // 2. Outer glowing geodesic wireframe
        const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
        const wireMat = new THREE.MeshBasicMaterial({
          color: 0x16f2b3,
          wireframe: true,
          transparent: true,
          opacity: 0.36,
        });
        const wireMesh = new THREE.Mesh(wireGeo, wireMat);
        rootGroup.add(wireMesh);
        disposables.push(wireGeo, wireMat);

        // 3. Three tilted 3D orbital rings
        const ringSpecs = [
          { radius: 1.9, tube: 0.018, color: 0x8b5cf6, rx: 1.15, ry: 0.35, opacity: 0.75 },
          { radius: 2.22, tube: 0.014, color: 0xec4899, rx: -0.95, ry: 0.8, opacity: 0.65 },
          { radius: 2.48, tube: 0.012, color: 0x16f2b3, rx: 0.55, ry: -1.1, opacity: 0.45 },
        ];

        const rings: import("three").Mesh[] = [];
        for (const spec of ringSpecs) {
          const ringGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 96);
          const ringMat = new THREE.MeshBasicMaterial({
            color: spec.color,
            transparent: true,
            opacity: spec.opacity,
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.rotation.set(spec.rx, spec.ry, 0);
          rootGroup.add(ringMesh);
          rings.push(ringMesh);
          disposables.push(ringGeo, ringMat);
        }

        // 4. Orbiting 3D geometric nodes
        const nodeColors = [0x16f2b3, 0xec4899, 0x8b5cf6, 0x38bdf8, 0xf59e0b, 0x16f2b3];
        const orbitNodes: OrbitNode[] = [];
        const cubeGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const octGeo = new THREE.OctahedronGeometry(0.16, 0);
        disposables.push(cubeGeo, octGeo);

        nodeColors.forEach((hex, idx) => {
          const nodeMat = new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: 0.45,
            roughness: 0.2,
            metalness: 0.6,
          });
          disposables.push(nodeMat);

          const nodeMesh = new THREE.Mesh(idx % 2 === 0 ? cubeGeo : octGeo, nodeMat);
          rootGroup.add(nodeMesh);
          orbitNodes.push({
            mesh: nodeMesh,
            radius: 1.85 + (idx % 3) * 0.28,
            speed: 0.45 + idx * 0.08,
            phase: (idx * Math.PI * 2) / nodeColors.length,
            tiltX: idx % 2 === 0 ? 0.55 : -0.45,
            tiltZ: idx % 3 === 0 ? 0.35 : -0.3,
          });
        });

        // 5. Ambient 3D particle field
        const particleCount = 130;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const palette = [
          new THREE.Color(0x16f2b3),
          new THREE.Color(0xec4899),
          new THREE.Color(0x8b5cf6),
        ];

        for (let i = 0; i < particleCount; i++) {
          const r = 2.6 + ((i * 73) % 100) / 45;
          const theta = (i * 2.39996) % (Math.PI * 2);
          const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = r * Math.cos(phi);

          const c = palette[i % palette.length];
          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
        }

        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const particleMat = new THREE.PointsMaterial({
          size: 0.045,
          vertexColors: true,
          transparent: true,
          opacity: 0.75,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        rootGroup.add(particles);
        disposables.push(particleGeo, particleMat);

        // Pointer hover parallax + drag-to-orbit interaction
        let targetTiltX = 0.2;
        let targetTiltY = 0;
        let dragOffsetY = 0;
        let dragOffsetX = 0;
        let isDragging = false;
        let lastPointerX = 0;
        let lastPointerY = 0;

        function onPointerMove(event: PointerEvent) {
          const rect = container?.getBoundingClientRect();
          if (!rect) return;
          const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
          targetTiltY = nx * 0.45;
          targetTiltX = ny * 0.35;

          if (isDragging) {
            dragOffsetY += (event.clientX - lastPointerX) * 0.008;
            dragOffsetX += (event.clientY - lastPointerY) * 0.008;
            lastPointerX = event.clientX;
            lastPointerY = event.clientY;
          }
        }

        function onPointerDown(event: PointerEvent) {
          isDragging = true;
          lastPointerX = event.clientX;
          lastPointerY = event.clientY;
        }

        function onPointerUp() {
          isDragging = false;
        }

        function onPointerLeave() {
          isDragging = false;
          targetTiltX = 0.2;
          targetTiltY = 0;
        }

        const domEl = renderer.domElement;
        domEl.addEventListener("pointermove", onPointerMove);
        domEl.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointerup", onPointerUp);
        domEl.addEventListener("pointerleave", onPointerLeave);

        const resizeObserver = new ResizeObserver((entries) => {
          for (const entry of entries) {
            const nextWidth = entry.contentRect.width || 320;
            const nextHeight = entry.contentRect.height || 320;
            camera.aspect = nextWidth / nextHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(nextWidth, nextHeight);
          }
        });
        resizeObserver.observe(container);

        const startTime = performance.now();

        function renderFrame(now: number) {
          const elapsed = (now - startTime) * 0.001;

          coreMesh.rotation.y = elapsed * 0.45;
          coreMesh.rotation.x = elapsed * 0.28;
          wireMesh.rotation.y = -elapsed * 0.32;
          wireMesh.rotation.z = elapsed * 0.22;

          if (rings[0]) rings[0].rotation.z = elapsed * 0.35;
          if (rings[1]) rings[1].rotation.x = -0.95 + Math.sin(elapsed * 0.5) * 0.2;
          if (rings[1]) rings[1].rotation.z = -elapsed * 0.28;
          if (rings[2]) rings[2].rotation.y = -1.1 + elapsed * 0.25;

          for (const node of orbitNodes) {
            const angle = elapsed * node.speed + node.phase;
            const x = Math.cos(angle) * node.radius;
            const z = Math.sin(angle) * node.radius;
            const y = Math.sin(angle + node.tiltZ) * node.tiltX;
            node.mesh.position.set(x, y, z);
            node.mesh.rotation.x += 0.015;
            node.mesh.rotation.y += 0.02;
          }

          particles.rotation.y = elapsed * 0.06;

          rootGroup.rotation.y +=
            (targetTiltY + dragOffsetY - rootGroup.rotation.y) * 0.06;
          rootGroup.rotation.x +=
            (targetTiltX + dragOffsetX - rootGroup.rotation.x) * 0.06;

          renderer.render(scene, camera);
        }

        if (prefersReducedMotion) {
          renderFrame(startTime + 1200);
        } else {
          const animate = (now: number) => {
            if (!isMounted) return;
            renderFrame(now);
            animationFrameId = window.requestAnimationFrame(animate);
          };
          animationFrameId = window.requestAnimationFrame(animate);
        }

        cleanupScene = () => {
          window.cancelAnimationFrame(animationFrameId);
          resizeObserver.disconnect();
          domEl.removeEventListener("pointermove", onPointerMove);
          domEl.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointerup", onPointerUp);
          domEl.removeEventListener("pointerleave", onPointerLeave);
          for (const item of disposables) {
            item.dispose();
          }
          renderer.dispose();
          if (domEl.parentNode === container) {
            container.removeChild(domEl);
          }
        };
      })
      .catch(() => {
        if (isMounted) setWebglUnavailable(true);
      });

    return () => {
      isMounted = false;
      cleanupScene?.();
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div className="flex h-80 w-full max-w-md items-center justify-center rounded-2xl border border-[#2a2e5a] bg-[#101123]/80 p-6 text-center">
        <p className="font-mono text-xs text-[#16f2b3]">
          Interactive 3D Core (WebGL unavailable in current browser context)
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex w-full max-w-md flex-col items-center">
      <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#16f2b3]/15 via-violet-500/15 to-pink-500/15 blur-3xl" />
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D WebGL developer core animation — drag or hover to rotate"
        className="relative h-80 w-full cursor-grab active:cursor-grabbing sm:h-96"
      />
      <span className="mt-1 rounded-full border border-[#2a2e5a] bg-[#101123]/90 px-3 py-1 font-mono text-[11px] text-slate-300">
        3D WebGL · Hover or Drag to Orbit
      </span>
    </div>
  );
}
