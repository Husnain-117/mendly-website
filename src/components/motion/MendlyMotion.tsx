"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

export const CARD_SELECTOR = [
  "[data-motion-card]",
  ".card-3d",
  "main article",
  "main .rounded-2xl.bg-white",
  "main .rounded-3xl.bg-white",
  "main .rounded-2xl.bg-mendly-mint",
  "main .rounded-2xl.bg-hero-pine",
  "main .rounded-3xl.bg-hero-pine",
  "main .rounded-xl.bg-white",
].join(", ");

const MAX_TILT_DEG = 7;
const LIFT_PX = 8;

const VERT_SHADER = `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision mediump float;
  uniform float uTime;
  uniform float uDpr;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec4 uCardRect;
  uniform float uCardRadius;
  uniform float uHover;
  uniform vec3 uColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    if (uHover <= 0.002) discard;
    vec2 p = vec2(gl_FragCoord.x / uDpr, uResolution.y - (gl_FragCoord.y / uDpr));
    vec2 halfSize = max(uCardRect.zw, vec2(1.0));
    float radius = min(uCardRadius, min(halfSize.x, halfSize.y));
    float dist = sdRoundedBox(p - uCardRect.xy, halfSize, radius);

    float insideMask = 1.0 - smoothstep(-0.75, 0.75, dist);
    float borderMask = 1.0 - smoothstep(0.0, 2.8, abs(dist));
    float mDist = length(p - uMouse);
    float innerGlow = exp(-(mDist * mDist) / (2.0 * 190.0 * 190.0));
    float rimGlow = exp(-(mDist * mDist) / (2.0 * 240.0 * 240.0));

    float n = noise(p * 0.022 + vec2(uTime * 0.16, -uTime * 0.12));
    float grain = (hash(p + fract(uTime * 0.35)) - 0.5) * 0.1;
    float shimmer = 0.88 + 0.18 * n + grain;

    float fillAlpha = insideMask * innerGlow * 0.28 * shimmer;
    float rimAlpha = borderMask * (0.3 + 0.7 * rimGlow);
    float alpha = clamp((fillAlpha + rimAlpha) * uHover, 0.0, 0.92);
    if (alpha <= 0.002) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function collectCards(root: ParentNode): HTMLElement[] {
  const candidates = Array.from(root.querySelectorAll<HTMLElement>(CARD_SELECTOR));
  const selected = new Set<HTMLElement>();

  for (const el of candidates) {
    if (el.closest("header, footer, [data-motion-ignore], .hero-trust-strip")) continue;
    const pos = window.getComputedStyle(el).position;
    if (pos === "absolute" || pos === "fixed") continue;
    let nested = false;
    for (let p = el.parentElement; p; p = p.parentElement) {
      if (selected.has(p)) {
        nested = true;
        break;
      }
    }
    if (nested) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 110 || rect.height < 70) continue;
    selected.add(el);
  }
  return Array.from(selected);
}

function isManagedCard(el: HTMLElement): boolean {
  if (el.hasAttribute("data-framer-managed") || el.hasAttribute("data-tilt-managed")) return true;
  if (el.hasAttribute("data-projection-id") || el.classList.contains("will-change-transform")) return true;
  if (el.style.transform.includes("perspective(") || el.style.touchAction === "pan-y") return true;
  const pos = window.getComputedStyle(el).position;
  if (pos === "sticky" || pos === "absolute" || pos === "fixed") return true;
  if (el.parentElement && window.getComputedStyle(el.parentElement).position === "sticky") return true;
  return Boolean(el.closest(".perspective-\\[1100px\\], #how-it-works"));
}

export default function MendlyMotion() {
  const pathname = usePathname();
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const checkNarrow = () =>
      window.innerWidth < 900 ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches;

    let interactive = !checkNarrow();
    let cancelled = false;
    let gsapCtx: gsap.Context | null = null;
    let gsapTimer = 0;

    gsap.registerPlugin(ScrollTrigger);

    // Trigger reveals only onEnter so GSAP never mutates SSR HTML before hydration
    const setupReveals = () => {
      if (cancelled) return;
      gsapTimer = window.setTimeout(() => {
        if (cancelled) return;
        gsapCtx = gsap.context(() => {
          collectCards(document)
            .filter((el) => !isManagedCard(el))
            .forEach((el, idx) => {
              if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
              ScrollTrigger.create({
                trigger: el,
                start: "top 92%",
                once: true,
                onEnter: () => {
                  gsap.fromTo(
                    el,
                    {
                      opacity: 0.35,
                      y: interactive ? 28 : 12,
                      scale: interactive ? 0.97 : 1,
                    },
                    {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      duration: 0.68,
                      delay: interactive ? (idx % 4) * 0.05 : 0,
                      ease: "power3.out",
                      clearProps: "transform,opacity",
                    }
                  );
                },
              });
            });

          Array.from(document.querySelectorAll<HTMLElement>("main section"))
            .filter((sec) => {
              if (
                sec.closest("[data-motion-ignore]") ||
                sec.classList.contains("hero-trust-strip") ||
                sec.id === "how-it-works" ||
                sec.id === "services" ||
                sec.querySelector(".sticky")
              ) return false;
              const pos = window.getComputedStyle(sec).position;
              if (pos === "sticky" || pos === "fixed") return false;
              return sec.getBoundingClientRect().top > window.innerHeight * 0.85;
            })
            .forEach((sec) => {
              ScrollTrigger.create({
                trigger: sec,
                start: "top 92%",
                once: true,
                onEnter: () => {
                  gsap.fromTo(
                    sec,
                    { opacity: 0.9, y: interactive ? 22 : 10 },
                    {
                      opacity: 1,
                      y: 0,
                      duration: 0.65,
                      ease: "power2.out",
                      clearProps: "transform,opacity",
                    }
                  );
                },
              });
            });
        });
        ScrollTrigger.refresh();
      }, 300);
    };

    if (document.readyState === "complete") setupReveals();
    else window.addEventListener("load", setupReveals, { once: true });

    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.OrthographicCamera | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let canvas: HTMLCanvasElement | null = null;
    let webglReady = false;
    let dpr = 1;

    const onContextLost = (e: Event) => { e.preventDefault(); disposeWebGL(); };
    const disposeWebGL = () => {
      webglReady = false;
      if (canvas) { canvas.removeEventListener("webglcontextlost", onContextLost); canvas.remove(); canvas = null; }
      geometry?.dispose(); geometry = null;
      material?.dispose(); material = null;
      renderer?.dispose(); renderer = null;
      scene = null; camera = null;
    };

    const initWebGL = () => {
      if (!interactive || !hostRef.current || webglReady) return;
      try {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
        renderer.setPixelRatio(dpr);
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.setClearColor(0x000000, 0);
        canvas = renderer.domElement;
        canvas.setAttribute("aria-hidden", "true");
        Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "40" });
        hostRef.current.appendChild(canvas);
        canvas.addEventListener("webglcontextlost", onContextLost, false);

        scene = new THREE.Scene();
        camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        geometry = new THREE.PlaneGeometry(2, 2);
        material = new THREE.ShaderMaterial({
          vertexShader: VERT_SHADER,
          fragmentShader: FRAG_SHADER,
          transparent: true,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            uTime: { value: 0 },
            uDpr: { value: dpr },
            uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
            uMouse: { value: new THREE.Vector2(-9999, -9999) },
            uCardRect: { value: new THREE.Vector4(0, 0, 1, 1) },
            uCardRadius: { value: 16 },
            uHover: { value: 0 },
            uColor: { value: new THREE.Vector3(224 / 255, 169 / 255, 59 / 255) },
          },
        });
        scene.add(new THREE.Mesh(geometry, material));
        webglReady = true;
      } catch {
        disposeWebGL();
      }
    };

    if (interactive) initWebGL();

    let hovered: HTMLElement | null = null;
    let canTilt = false;
    let prevAnim = "";
    let prevTrans = "";
    let tmx = -9999, tmy = -9999, cmx = -9999, cmy = -9999;
    let tHov = 0, cHov = 0, tRx = 0, tRy = 0, cRx = 0, cRy = 0, tLift = 0, cLift = 0;
    let cardRadius = 16;
    let rafId = 0, lastTime = 0, shaderTime = 0;

    const release = (el: HTMLElement | null, tiltable: boolean) => {
      if (!el || !tiltable) return;
      el.style.transition = "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.transform = "";
      window.setTimeout(() => {
        el.style.animationPlayState = prevAnim;
        el.style.transition = prevTrans;
        el.style.willChange = "";
      }, 330);
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      shaderTime += dt;
      const k = 1 - Math.exp(-10 * dt);
      const km = 1 - Math.exp(-14 * dt);
      cHov += (tHov - cHov) * k;
      cmx += (tmx - cmx) * km;
      cmy += (tmy - cmy) * km;
      cRx += (tRx - cRx) * k;
      cRy += (tRy - cRy) * k;
      cLift += (tLift - cLift) * k;

      if (hovered && canTilt) {
        hovered.style.willChange = "transform";
        hovered.style.transform = `perspective(1000px) translate3d(0, ${cLift.toFixed(2)}px, 0) rotateX(${cRx.toFixed(2)}deg) rotateY(${cRy.toFixed(2)}deg)`;
      }

      if (webglReady && renderer && scene && camera && material) {
        if (hovered) {
          const r = hovered.getBoundingClientRect();
          material.uniforms.uCardRect.value.set(r.left + r.width * 0.5, r.top + r.height * 0.5, r.width * 0.5, r.height * 0.5);
          material.uniforms.uCardRadius.value = cardRadius;
        }
        material.uniforms.uTime.value = shaderTime;
        material.uniforms.uMouse.value.set(cmx, cmy);
        material.uniforms.uHover.value = cHov;
        renderer.render(scene, camera);
      }

      const moving = Math.abs(tRx - cRx) > 0.02 || Math.abs(tRy - cRy) > 0.02 || Math.abs(tLift - cLift) > 0.05;
      if (tHov > 0 || cHov > 0.004 || (hovered && moving)) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        if (!hovered && webglReady && renderer && scene && camera && material) {
          material.uniforms.uHover.value = 0;
          renderer.render(scene, camera);
        }
      }
    };

    const startLoop = () => {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (!interactive || e.pointerType !== "mouse") return;
      const el = e.target instanceof Element ? e.target.closest(CARD_SELECTOR) : null;
      const card = el instanceof HTMLElement && !el.closest("header, footer, [data-motion-ignore], .hero-trust-strip") ? el : null;

      if (card !== hovered) {
        release(hovered, canTilt);
        hovered = card;
        if (hovered) {
          canTilt = !isManagedCard(hovered);
          if (canTilt) {
            prevAnim = hovered.style.animationPlayState;
            prevTrans = hovered.style.transition;
            hovered.style.animationPlayState = "paused";
            hovered.style.transition = "none";
          }
          const r = parseFloat(window.getComputedStyle(hovered).borderTopLeftRadius);
          cardRadius = Number.isFinite(r) ? r : 16;
          if (cHov < 0.02) { cmx = e.clientX; cmy = e.clientY; }
          tHov = 1;
        } else {
          canTilt = false; tHov = 0; tRx = 0; tRy = 0; tLift = 0;
        }
      }

      if (hovered) {
        tmx = e.clientX; tmy = e.clientY;
        if (canTilt) {
          const r = hovered.getBoundingClientRect();
          const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
          tRx = (0.5 - py) * 2 * MAX_TILT_DEG;
          tRy = (px - 0.5) * 2 * MAX_TILT_DEG;
          tLift = -LIFT_PX;
        }
        startLoop();
      } else if (cHov > 0.004) {
        startLoop();
      }
    };

    const onLeave = () => {
      release(hovered, canTilt);
      hovered = null; canTilt = false; tHov = 0; tRx = 0; tRy = 0; tLift = 0;
      startLoop();
    };

    const onScroll = () => { if (hovered && webglReady) startLoop(); };
    const onResize = () => {
      interactive = !checkNarrow();
      if (!interactive) { onLeave(); disposeWebGL(); return; }
      if (!webglReady) initWebGL();
      else if (renderer && material) {
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        renderer.setPixelRatio(dpr);
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        material.uniforms.uDpr.value = dpr;
        material.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      }
      ScrollTrigger.refresh();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", setupReveals);
      window.clearTimeout(gsapTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      release(hovered, canTilt);
      if (gsapCtx) gsapCtx.revert();
      disposeWebGL();
    };
  }, [pathname]);

  return <div ref={hostRef} />;
}