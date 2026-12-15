import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ScrollTrigger, prefersReducedMotion, useIsoLayoutEffect } from '../lib/motion';
import { APARTMENTS_PX, PLACES, buildValley } from './valleyScene';

/* ─────────────────────────────────────────────────────────────
   Signature moment: a pinned, scroll-driven flight over a 3D
   model of the real Soča valley, stopping at each apartment.
   ───────────────────────────────────────────────────────────── */

type Stop = { id: string; place: string; title: string; body: string };

const STOPS: Stop[] = [
  {
    id: 'soca',
    place: 'Soča village',
    title: 'Apartment Flajs',
    body: 'Upper valley, where the river is still young and ice-clear. Garden, mountain views, total quiet.',
  },
  {
    id: 'cezsoca',
    place: 'Čezsoča',
    title: 'Apartment pr Fejtne',
    body: 'Five minutes on foot to the river beach, five minutes by car to Bovec’s cafés and rafting docks.',
  },
  {
    id: 'trnovo',
    place: 'Trnovo ob Soči',
    title: 'Apartment Kuhala',
    body: 'Downstream towards Kobarid: canyons, waterfalls and room for the whole family.',
  },
];

export function ValleySection() {
  const section = useRef<HTMLElement>(null);
  const canvasWrap = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const placeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progress = useRef(0);
  const [active, setActive] = useState(0);

  // Scroll pin + progress
  useIsoLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    // CSS sticky does the pinning (the compositor keeps it perfectly still on phones, with no
    // jump where the pin starts or ends); ScrollTrigger only reads how far through we are.
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress.current = self.progress;
        const idx = Math.min(STOPS.length - 1, Math.floor(self.progress * STOPS.length * 0.999));
        setActive((prev) => (prev === idx ? prev : idx));
      },
    });
    return () => st.kill();
  }, []);

  // Three.js scene: built while the page is idle after load (so it doesn't hitch mid-scroll),
  // or right away if the visitor reaches the section first.
  useEffect(() => {
    const wrap = canvasWrap.current;
    if (!wrap) return;
    let cleanup: (() => void) | null = null;
    let cancelled = false;
    const build = () => {
      if (cleanup || cancelled) return;
      lazy.disconnect();
      cleanup = initScene(wrap, progress, labelRefs, placeRefs);
    };
    const lazy = new IntersectionObserver(([entry]) => entry.isIntersecting && build(), { rootMargin: '60% 0px' });
    lazy.observe(wrap);
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
      .requestIdleCallback;
    const kick = () => (idle ? idle(build, { timeout: 2500 }) : window.setTimeout(build, 1200));
    const startTimer = window.setTimeout(kick, 1500);
    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      lazy.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    // 360svh of scroll: one screen to arrive plus 2.6 screens of flight, same pacing as before.
    <section ref={section} id="valley" className="relative h-[360svh] bg-[#e8e1d3] text-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
      <div
        ref={canvasWrap}
        className="absolute inset-0 opacity-0 transition-opacity duration-[1200ms] ease-out"
        aria-hidden="true"
      />

      {/* Projected 3D labels */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PLACES.map((pl, i) => (
          <div
            key={pl.label}
            ref={(el) => { placeRefs.current[i] = el; }}
            className="absolute left-0 top-0 opacity-0 transition-opacity duration-500"
          >
            <span
              className={`flex flex-col items-center gap-1 font-semibold uppercase text-paper [text-shadow:0_1px_8px_rgba(20,30,26,.7)] whitespace-nowrap ${
                pl.kind === 'town' ? 'text-[0.85rem] tracking-[0.22em]' : 'text-[0.68rem] tracking-[0.14em]'
              }`}
            >
              {pl.label}
              <span className={`rounded-full bg-paper shadow ${pl.kind === 'town' ? 'h-2 w-2' : 'h-1.5 w-1.5'}`} />
            </span>
          </div>
        ))}
        {STOPS.map((stop, i) => (
          <div
            key={stop.id}
            ref={(el) => { labelRefs.current[i] = el; }}
            className="absolute left-0 top-0 opacity-0 transition-opacity duration-300"
          >
            <span
              className={`block whitespace-nowrap rounded-full px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                active === i ? 'bg-larch text-paper shadow-[0_6px_16px_-6px_rgba(148,86,42,.6)]' : 'bg-paper/90 text-ink shadow-[0_4px_14px_-6px_rgba(28,36,32,.35)]'
              }`}
            >
              {stop.place}
            </span>
          </div>
        ))}
      </div>

      {/* Soft edge fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-paper via-paper/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 fade-up-linen" />

      <div className="relative z-10 h-full container-x flex flex-col justify-between pt-28 pb-10 md:pb-14 short:pt-[88px] short:pb-4 md:short:pb-4 pointer-events-none">
        <div className="max-w-xl">
          <p className="eyebrow short:hidden">The valley</p>
          <h2 className="display-lg mt-5 short:mt-0 short:!text-[1.6rem]">
            Follow the Soča <em className="italic text-river">downstream</em>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div className="relative min-h-[190px] max-w-md short:min-h-[96px] short:max-w-sm">
            {STOPS.map((stop, i) => (
              <article
                key={stop.id}
                aria-hidden={active !== i}
                className={`absolute inset-x-0 bottom-0 rounded-[20px] bg-paper/95 md:bg-paper/85 md:backdrop-blur-md p-6 md:p-7 short:!p-4 shadow-[0_20px_50px_-24px_rgba(28,36,32,.35)] transition-[opacity,transform] ease-[cubic-bezier(.16,1,.3,1)] ${
                  // outgoing card leaves quickly, the next one arrives after it: never two at once
                  active === i ? 'opacity-100 translate-y-0 duration-500 delay-200' : 'opacity-0 translate-y-4 duration-200 delay-0 pointer-events-none'
                }`}
              >
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-larch">{stop.place}</p>
                <h3 className="font-display text-2xl md:text-[1.75rem] mt-2 tracking-tight short:!text-xl short:mt-1">{stop.title}</h3>
                <p className="mt-3 text-sm md:text-[0.95rem] text-ink-soft leading-relaxed short:hidden">{stop.body}</p>
              </article>
            ))}
          </div>

          <ol className="flex md:flex-col gap-3 md:items-end">
            {STOPS.map((stop, i) => (
              <li key={stop.id} className="flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em]">
                <span className={`transition-colors duration-500 hidden md:inline ${active === i ? 'text-ink' : 'text-ink/60'}`}>{stop.place}</span>
                <span className={`h-[3px] rounded-full transition-all duration-500 ${active === i ? 'w-10 bg-river' : 'w-5 bg-ink/20'}`} />
              </li>
            ))}
          </ol>
        </div>
      </div>
      </div>
    </section>
  );
}

function initScene(
  wrap: HTMLDivElement,
  progress: { current: number },
  labelRefs: { current: (HTMLDivElement | null)[] },
  placeRefs: { current: (HTMLDivElement | null)[] },
) {
  let renderer: THREE.WebGLRenderer;
  try {
    // Phones: no MSAA and a lower pixel ratio keep GPU memory well inside iOS Safari's tab budget.
    renderer = new THREE.WebGLRenderer({ antialias: window.innerWidth >= 768, alpha: false, powerPreference: 'high-performance' });
  } catch {
    return () => {}; // no WebGL: the backdrop colour + cards still tell the story
  }
  const isMobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  wrap.appendChild(renderer.domElement);

  const HAZE = new THREE.Color('#e8e1d3');
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(HAZE, 0.0046);

  const camera = new THREE.PerspectiveCamera(isMobile ? 58 : 42, wrap.clientWidth / wrap.clientHeight, 0.1, 900);

  // Sky dome: cool blue overhead fading into warm valley haze.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(600, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { top: { value: new THREE.Color('#9fbccb') }, bottom: { value: HAZE } },
      vertexShader:
        'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader:
        'uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float t = smoothstep(-0.02, 0.55, vP.y); gl_FragColor = vec4(mix(bottom, top, t), 1.0); \n#include <colorspace_fragment>\n }',
    }),
  );
  scene.add(sky);

  const valley = buildValley(isMobile);
  scene.add(valley.group);

  // Apartment markers
  const markerMat = new THREE.MeshBasicMaterial({ color: '#c47a42' });
  const markers = APARTMENTS_PX.map(([px, py]) => {
    const base = valley.world(px, py);
    const g = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 6), markerMat);
    pole.position.y = 1.2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 16), markerMat);
    head.position.y = 2.55;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.6, 0.78, 40),
      new THREE.MeshBasicMaterial({ color: '#c47a42', transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.08;
    g.add(pole, head, ring);
    g.position.copy(base);
    scene.add(g);
    return { group: g, ring, base, anchor: base.clone().add(new THREE.Vector3(0, 3.3, 0)) };
  });

  const placeAnchors = PLACES.map((pl) =>
    (pl.kind === 'peak' ? valley.peakNear(pl.px[0], pl.px[1], 16) : valley.world(pl.px[0], pl.px[1])).add(new THREE.Vector3(0, 1.2, 0)),
  );

  // Camera keyframes: an intro above Trenta, a stop at each apartment, gentle transits between.
  const [F, Cz, T] = markers.map((mk) => mk.base);
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const camPath = new THREE.CatmullRomCurve3(
    [
      V(F.x + 52, 40, F.z - 6),
      V(F.x + 22, 21, F.z + 2),
      V((F.x + Cz.x) / 2 + 10, 34, (F.z + Cz.z) / 2 - 26),
      V(Cz.x + 30, 24, Cz.z - 12),
      V(Cz.x + 22, 36, (Cz.z + T.z) / 2),
      V(T.x + 22, 24, T.z - 22),
      V(T.x + 17, 20, T.z - 17),
    ],
    false,
    'centripetal',
  );
  const lookPath = new THREE.CatmullRomCurve3(
    [
      V(F.x - 2, 2, F.z),
      V(F.x - 12, 1.5, F.z + 3.5),
      V((F.x + Cz.x) / 2, 1, (F.z + Cz.z) / 2 - 8),
      V(Cz.x - 6, 0, Cz.z - 12),
      V(T.x - 4, 1, T.z - 16),
      V(T.x - 6, 0, T.z + 3),
      V(T.x - 5, 0, T.z + 3),
    ],
    false,
    'centripetal',
  );
  // Slow down at the three stops (p = 1/6, 1/2, 5/6), speed up between them.
  const dwell = (p: number) => p + (0.8 * Math.sin(6 * Math.PI * p)) / (6 * Math.PI);

  const mouse = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  const onResize = () => {
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  // Observe the wrapper itself: ScrollTrigger's pin locks its size until a refresh.
  const ro = new ResizeObserver(onResize);
  ro.observe(wrap);

  let visible = true;
  const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: '100px' });
  io.observe(wrap);

  const reduced = prefersReducedMotion();
  let eased = progress.current;
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const proj = new THREE.Vector3();
  const clock = new THREE.Clock();
  let raf = 0;
  let shown = false;

  const place = (el: HTMLDivElement | null, anchor: THREE.Vector3, maxDist: number, pin = false) => {
    if (!el) return;
    // Keep labels below the headline; on tall phone screens the headline takes less of the height.
    const labelTop = camera.aspect < 0.9 ? (pin ? 0.72 : 0.6) : pin ? 0.45 : 0.3;
    proj.copy(anchor).project(camera);
    // Only label what is reasonably close and below the headline.
    const near = camera.position.distanceTo(anchor) < maxDist;
    const onScreen = near && proj.z < 1 && Math.abs(proj.x) < 0.95 && proj.y < labelTop && proj.y > -0.95;
    const x = (proj.x * 0.5 + 0.5) * wrap.clientWidth;
    const y = (-proj.y * 0.5 + 0.5) * wrap.clientHeight;
    el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
    el.style.opacity = onScreen ? '1' : '0';
  };

  const render = () => {
    raf = requestAnimationFrame(render);
    if (!visible) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;
    eased += (progress.current - eased) * (reduced ? 1 : 0.07);
    const u = THREE.MathUtils.clamp(dwell(eased), 0, 1);

    camPath.getPoint(u, camPos);
    lookPath.getPoint(u, look);
    if (!reduced) {
      camPos.x += mouse.x * 1.2 + Math.sin(t * 0.17) * 0.5;
      camPos.y += -mouse.y * 0.6 + Math.sin(t * 0.23) * 0.25;
    }
    // Portrait screens are too narrow for the wide Bovec + Čezsoča shot: aim at the Čezsoča pin instead.
    if (camera.aspect < 0.9) {
      const wCz = Math.exp(-(((u - 0.5) / 0.12) ** 2));
      look.lerp(Cz, 0.9 * wCz);
      look.lerp(T, 0.8 * Math.exp(-(((u - 1) / 0.12) ** 2)));
    }
    // Portrait screens: tilt down a little so the pin clears the story card.
    look.y -= camera.aspect < 0.9 ? 4 : camera.aspect < 1.3 ? 3 : 0;
    camera.position.copy(camPos);
    camera.lookAt(look);
    sky.position.copy(camPos);

    if (!reduced) {
      valley.riverTex.offset.y -= dt * 0.35;
      valley.clouds.forEach((c) => { c.position.x -= dt * c.userData.speed; });
    }

    markers.forEach((mk, i) => {
      const ph = (t * 0.7 + i * 0.33) % 1;
      mk.ring.scale.setScalar(1 + ph * 1.6);
      (mk.ring.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - ph);
      mk.group.position.y = mk.base.y + Math.sin(t * 1.4 + i) * 0.08;
      place(labelRefs.current[i], mk.anchor, 70, true);
    });
    placeAnchors.forEach((a, i) => place(placeRefs.current[i], a, 120));

    renderer.render(scene, camera);
    if (!shown) {
      shown = true;
      wrap.style.opacity = '1';
    }
  };
  render();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    window.removeEventListener('pointermove', onMove);
    ro.disconnect();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((mm) => mm.dispose());
      else mat?.dispose();
    });
    valley.riverTex.dispose();
    valley.detail.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
