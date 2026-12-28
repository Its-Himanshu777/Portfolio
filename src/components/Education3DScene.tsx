"use client";

import { useEffect, useRef, useState } from "react";

export function Education3DScene() {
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

        const width = container.clientWidth || 360;
        const height = container.clientHeight || 320;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);

        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
        camera.position.set(0, 0.2, 6);

        const ambientLight = new THREE.AmbientLight(0xe0e7ff, 0.85);
        scene.add(ambientLight);

        const mintLight = new THREE.PointLight(0x16f2b3, 18, 18);
        mintLight.position.set(3, 2.8, 3);
        scene.add(mintLight);

        const violetLight = new THREE.PointLight(0x8b5cf6, 16, 18);
        violetLight.position.set(-3, -2, 3);
        scene.add(violetLight);

        const rootGroup = new THREE.Group();
        scene.add(rootGroup);

        const disposables: Array<{ dispose: () => void }> = [];

        // Inner faceted octahedron prism
        const prismGeo = new THREE.OctahedronGeometry(1.15, 0);
        const prismMat = new THREE.MeshStandardMaterial({
          color: 0x1e1b4b,
          emissive: 0x0f766e,
          emissiveIntensity: 0.45,
          roughness: 0.2,
          metalness: 0.82,
          flatShading: true,
        });
        const prismMesh = new THREE.Mesh(prismGeo, prismMat);
        rootGroup.add(prismMesh);
        disposables.push(prismGeo, prismMat);

        // Outer wireframe diamond shell
        const shellGeo = new THREE.OctahedronGeometry(1.52, 1);
        const shellMat = new THREE.MeshBasicMaterial({
          color: 0x8b5cf6,
          wireframe: true,
          transparent: true,
          opacity: 0.38,
        });
        const shellMesh = new THREE.Mesh(shellGeo, shellMat);
        rootGroup.add(shellMesh);
        disposables.push(shellGeo, shellMat);

        // Intersecting gyroscope rings
        const gyroGeo1 = new THREE.TorusGeometry(2.05, 0.018, 16, 96);
        const gyroMat1 = new THREE.MeshBasicMaterial({
          color: 0x16f2b3,
          transparent: true,
          opacity: 0.65,
        });
        const gyroRing1 = new THREE.Mesh(gyroGeo1, gyroMat1);
        gyroRing1.rotation.set(1.1, 0.3, 0);
        rootGroup.add(gyroRing1);
        disposables.push(gyroGeo1, gyroMat1);

        const gyroGeo2 = new THREE.TorusGeometry(2.35, 0.014, 16, 96);
        const gyroMat2 = new THREE.MeshBasicMaterial({
          color: 0xec4899,
          transparent: true,
          opacity: 0.55,
        });
        const gyroRing2 = new THREE.Mesh(gyroGeo2, gyroMat2);
        gyroRing2.rotation.set(-0.8, 0.9, 0);
        rootGroup.add(gyroRing2);
        disposables.push(gyroGeo2, gyroMat2);

        // Orbiting knowledge spheres
        const sphereGeo = new THREE.SphereGeometry(0.11, 16, 16);
        const sphereMatMint = new THREE.MeshStandardMaterial({
          color: 0x16f2b3,
          emissive: 0x16f2b3,
          emissiveIntensity: 0.6,
        });
        const sphereMatPink = new THREE.MeshStandardMaterial({
          color: 0xec4899,
          emissive: 0xec4899,
          emissiveIntensity: 0.6,
        });
        disposables.push(sphereGeo, sphereMatMint, sphereMatPink);

        const satellites = [
          new THREE.Mesh(sphereGeo, sphereMatMint),
          new THREE.Mesh(sphereGeo, sphereMatPink),
          new THREE.Mesh(sphereGeo, sphereMatMint),
        ];
        satellites.forEach((sat) => rootGroup.add(sat));

        let targetX = 0.15;
        let targetY = 0;
        let dragX = 0;
        let dragY = 0;
        let isDragging = false;
        let prevX = 0;
        let prevY = 0;

        const domEl = renderer.domElement;

        function onPointerMove(e: PointerEvent) {
          const rect = container?.getBoundingClientRect();
          if (!rect) return;
          targetY = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.45;
          targetX = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.35;
          if (isDragging) {
            dragY += (e.clientX - prevX) * 0.008;
            dragX += (e.clientY - prevY) * 0.008;
            prevX = e.clientX;
            prevY = e.clientY;
          }
        }

        function onPointerDown(e: PointerEvent) {
          isDragging = true;
          prevX = e.clientX;
          prevY = e.clientY;
        }

        function onPointerUp() {
          isDragging = false;
        }

        function onPointerLeave() {
          isDragging = false;
          targetX = 0.15;
          targetY = 0;
        }

        domEl.addEventListener("pointermove", onPointerMove);
        domEl.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointerup", onPointerUp);
        domEl.addEventListener("pointerleave", onPointerLeave);

        const resizeObserver = new ResizeObserver((entries) => {
          for (const entry of entries) {
            const w = entry.contentRect.width || 320;
            const h = entry.contentRect.height || 300;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          }
        });
        resizeObserver.observe(container);

        const startTime = performance.now();

        function renderFrame(now: number) {
          const t = (now - startTime) * 0.001;

          prismMesh.rotation.y = t * 0.5;
          prismMesh.rotation.x = Math.sin(t * 0.6) * 0.25;
          prismMesh.position.y = Math.sin(t * 1.4) * 0.08;

          shellMesh.rotation.y = -t * 0.3;
          shellMesh.rotation.z = t * 0.2;

          gyroRing1.rotation.z = t * 0.4;
          gyroRing2.rotation.z = -t * 0.32;

          satellites.forEach((sat, idx) => {
            const angle = t * (0.65 + idx * 0.15) + (idx * Math.PI * 2) / 3;
            const radius = idx === 1 ? 2.35 : 2.05;
            sat.position.set(
              Math.cos(angle) * radius,
              Math.sin(angle * 1.2) * 0.75,
              Math.sin(angle) * radius
            );
          });

          rootGroup.rotation.y += (targetY + dragY - rootGroup.rotation.y) * 0.06;
          rootGroup.rotation.x += (targetX + dragX - rootGroup.rotation.x) * 0.06;

          renderer.render(scene, camera);
        }

        if (prefersReducedMotion) {
          renderFrame(startTime + 900);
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
      <div className="flex h-72 w-full max-w-md items-center justify-center rounded-2xl border border-[#2a2e5a] bg-[#101123]/80 p-6 text-center">
        <p className="font-mono text-xs text-[#16f2b3]">
          Interactive 3D Education Prism (WebGL unavailable)
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex w-full max-w-md flex-col items-center">
      <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-violet-500/15 via-[#16f2b3]/15 to-pink-500/15 blur-3xl" />
      <div
        ref={mountRef}
        role="img"
        aria-label="Interactive 3D WebGL prism animation for education section"
        className="relative h-72 w-full cursor-grab active:cursor-grabbing sm:h-80"
      />
    </div>
  );
}
