import { useEffect, useRef } from "react";

/** Abstract 3D "design + code" sculpture: a wireframe core with orbiting shapes. Browser-only. */
export function OrbitScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    void import("three").then((THREE) => {
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      const white = 0xffffff;
      const group = new THREE.Group();
      scene.add(group);
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.7, 1),
        new THREE.MeshBasicMaterial({ color: white, wireframe: true, transparent: true, opacity: 0.85 }),
      );
      group.add(core);
      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.05, 0),
        new THREE.MeshStandardMaterial({ color: 0xc7d2fe, flatShading: true, roughness: 0.4 }),
      );
      group.add(inner);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.8, 0.025, 8, 120),
        new THREE.MeshBasicMaterial({ color: white, transparent: true, opacity: 0.5 }),
      );
      ring.rotation.x = 1.2;
      group.add(ring);

      const shapes = [
        new THREE.BoxGeometry(0.45, 0.45, 0.45),
        new THREE.OctahedronGeometry(0.32),
        new THREE.TorusGeometry(0.24, 0.09, 12, 32),
        new THREE.ConeGeometry(0.28, 0.5, 4),
      ].map((g, i) => {
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: i % 2 ? 0xffffff : 0xa5b4fc, flatShading: true }));
        group.add(m);
        return m;
      });

      scene.add(new THREE.AmbientLight(white, 0.7));
      const light = new THREE.DirectionalLight(white, 1.6);
      light.position.set(3, 4, 5);
      scene.add(light);

      const pointer = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointer.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      host.addEventListener("pointermove", onMove);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        renderer.setSize(w, h);
        camera.aspect = w / Math.max(h, 1);
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();

      const clock = new THREE.Clock();
      let raf = 0;
      const frame = () => {
        const t = reduce ? 1.2 : clock.getElapsedTime();
        core.rotation.set(t * 0.15, t * 0.22, 0);
        inner.rotation.set(-t * 0.3, t * 0.2, 0);
        shapes.forEach((m, i) => {
          const a = t * 0.5 + (i * Math.PI) / 2;
          m.position.set(Math.cos(a) * 2.8, Math.sin(a) * 0.95, Math.sin(a) * 2.3);
          m.rotation.set(t + i, t * 0.8, 0);
        });
        group.rotation.y += (pointer.x * 0.4 - group.rotation.y) * 0.05;
        group.rotation.x += (pointer.y * 0.25 - group.rotation.x) * 0.05;
        renderer.render(scene, camera);
        if (!reduce) raf = requestAnimationFrame(frame);
      };
      frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        host.removeEventListener("pointermove", onMove);
        renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="absolute inset-0" />;
}
