import { useEffect, useRef, useState } from "react";
import type { Project } from "../../data/portfolio";

/** Three.js curved ring of project images: drag or scroll to rotate, click to open. Browser-only. */
export function WorkCarousel({ projects, onActive }: { projects: Project[]; onActive?: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    const start = () =>
      void import("three").then((THREE) => {
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        host.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

        const n = projects.length;
        const radius = 6;
        const w = 3.4, h = 2.55;
        const step = (Math.PI * 2) / n;
        const ring = new THREE.Group();
        scene.add(ring);
        const loader = new THREE.TextureLoader();
        const meshes = projects.map((p, i) => {
          const geo = new THREE.PlaneGeometry(w, h, 24, 1);
          const pos = geo.attributes['position']!;
          for (let v = 0; v < pos.count; v++) {
            const x = pos.getX(v);
            const a = x / radius;
            pos.setX(v, Math.sin(a) * radius);
            pos.setZ(v, Math.cos(a) * radius - radius);
          }
          geo.computeVertexNormals();
          const tex = loader.load(`${p.src}-800.webp`);
          tex.colorSpace = THREE.SRGBColorSpace;
          const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true });
          const m = new THREE.Mesh(geo, mat);
          const angle = i * step;
          m.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
          m.rotation.y = angle;
          m.userData["index"] = i;
          ring.add(m);
          return m;
        });

        let target = 0, current = 0, velocity = 0, hover = -1, lastActive = -1;
        let dragging = false, startX = 0, startTarget = 0, moved = 0;
        const raycaster = new THREE.Raycaster();
        const ndc = new THREE.Vector2();
        const pick = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
          raycaster.setFromCamera(ndc, camera);
          const hit = raycaster.intersectObjects(meshes)[0];
          return hit ? (hit.object.userData["index"] as number) : -1;
        };
        const down = (e: PointerEvent) => {
          dragging = true; moved = 0; startX = e.clientX; startTarget = target;
          host.setPointerCapture(e.pointerId); setGrabbing(true);
        };
        const move = (e: PointerEvent) => {
          if (dragging) {
            const dx = e.clientX - startX;
            moved = Math.max(moved, Math.abs(dx));
            target = startTarget - dx * 0.005;
          } else {
            hover = pick(e);
            host.style.cursor = hover >= 0 ? "pointer" : "grab";
          }
        };
        const up = (e: PointerEvent) => {
          if (!dragging) return;
          dragging = false; setGrabbing(false);
          if (moved < 6) {
            const i = pick(e);
            if (i >= 0) window.open(projects[i]!.original, "_blank", "noopener");
          } else {
            target = Math.round(target / step) * step;
          }
        };
        const leave = () => { hover = -1; };
        host.addEventListener("pointerdown", down);
        host.addEventListener("pointermove", move);
        host.addEventListener("pointerup", up);
        host.addEventListener("pointercancel", up);
        host.addEventListener("pointerleave", leave);

        // Page scroll gently turns the ring, without hijacking the wheel.
        let lastY = window.scrollY;
        const onScroll = () => {
          velocity += (window.scrollY - lastY) * 0.0016;
          lastY = window.scrollY;
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        const resize = () => {
          const { clientWidth: cw, clientHeight: ch } = host;
          renderer.setSize(cw, ch);
          camera.aspect = cw / Math.max(ch, 1);
          camera.position.set(0, 0.6, radius + (camera.aspect < 1 ? 9 : 6.5));
          camera.lookAt(0, 0, radius - 2);
          camera.updateProjectionMatrix();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(host);
        resize();

        let raf = 0;
        let visible = true;
        const io = new IntersectionObserver(([en]) => {
          visible = !!en?.isIntersecting;
          if (visible && !raf) raf = requestAnimationFrame(frame);
        });
        io.observe(host);
        const frame = () => {
          raf = 0;
          target += velocity; velocity *= 0.9;
          if (!dragging && Math.abs(velocity) < 0.0005) target += (Math.round(target / step) * step - target) * 0.04;
          current += (target - current) * 0.08;
          ring.rotation.y = -current;
          const active = ((Math.round(current / step) % n) + n) % n;
          if (active !== lastActive) { lastActive = active; onActive?.(active); }
          meshes.forEach((m, i) => {
            const s = i === hover ? 1.05 : 1;
            m.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
            const d = Math.abs(((i * step - current) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
            (m.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = 0.35 + 0.65 * (d / Math.PI);
          });
          renderer.render(scene, camera);
          if (visible) raf = requestAnimationFrame(frame);
        };
        frame();

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect(); io.disconnect();
          window.removeEventListener("scroll", onScroll);
          host.removeEventListener("pointerdown", down);
          host.removeEventListener("pointermove", move);
          host.removeEventListener("pointerup", up);
          host.removeEventListener("pointercancel", up);
          host.removeEventListener("pointerleave", leave);
          meshes.forEach((m) => { m.geometry.dispose(); const mat = m.material as InstanceType<typeof THREE.MeshBasicMaterial>; mat.map?.dispose(); mat.dispose(); });
          renderer.dispose();
          renderer.domElement.remove();
        };
      });
    // Defer loading three.js until the section is near the screen.
    const lazy = new IntersectionObserver(([en]) => { if (en?.isIntersecting) { lazy.disconnect(); start(); } }, { rootMargin: "400px" });
    lazy.observe(host);
    return () => { disposed = true; lazy.disconnect(); cleanup(); };
  }, [projects, onActive]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-testid="work-carousel"
      className={`relative h-[60vh] min-h-[22rem] w-full touch-pan-y select-none ${grabbing ? "cursor-grabbing" : "cursor-grab"}`}
    />
  );
}
