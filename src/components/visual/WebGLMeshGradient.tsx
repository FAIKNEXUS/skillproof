import { useEffect, useRef, useState } from 'react';
import { Mesh, Program, Renderer, Triangle } from 'ogl';
import { cn } from '@/utils/cn';

interface WebGLMeshGradientProps {
  className?: string;
  /** Keep intensity lighter when placed behind compact inner headers */
  intensity?: 'hero' | 'subtle';
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

/**
 * Pastel mesh gradient shader using exact VibeFather palette:
 * Cream #FFF1E4, Apricot #FF9E7A, Lilac #B39DFF, Glacier #8FD3FF, Butter #FFE08A, Seafoam #9EECD0
 */
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform vec2 uResolution;
  uniform float uSubtle;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * aspect;

    // Smooth pointer influence
    vec2 ptr = (uPointer - 0.5) * aspect * 0.14;
    float t = uTime * 0.18;

    // Organic domain warp
    float n1 = noise(p * 1.45 + vec2(t * 0.6, -t * 0.4));
    float n2 = noise(p * 1.85 + vec2(-t * 0.45, t * 0.55) + n1 * 0.85);
    vec2 warped = uv + (vec2(n1, n2) - 0.5) * 0.22 + ptr * (0.45 - length(p - ptr) * 0.22);

    // Exact VibeFather gradient palette
    vec3 cCream   = vec3(1.000, 0.945, 0.894); // #FFF1E4
    vec3 cApricot = vec3(1.000, 0.620, 0.478); // #FF9E7A
    vec3 cLilac   = vec3(0.702, 0.616, 1.000); // #B39DFF
    vec3 cGlacier = vec3(0.561, 0.827, 1.000); // #8FD3FF
    vec3 cButter  = vec3(1.000, 0.878, 0.541); // #FFE08A
    vec3 cSeafoam = vec3(0.620, 0.925, 0.816); // #9EECD0
    vec3 cCanvas  = vec3(0.984, 0.980, 0.973); // #FBFAF8

    // Moving pastel centers
    vec2 p1 = vec2(0.18 + sin(t * 0.9) * 0.10, 0.78 + cos(t * 0.7) * 0.08);
    vec2 p2 = vec2(0.82 + cos(t * 0.8) * 0.10, 0.76 + sin(t * 0.65) * 0.09);
    vec2 p3 = vec2(0.72 + sin(t * 0.7 + 1.2) * 0.12, 0.24 + cos(t * 0.85) * 0.08);
    vec2 p4 = vec2(0.24 + cos(t * 0.6 + 2.1) * 0.10, 0.26 + sin(t * 0.75) * 0.09);
    vec2 p5 = vec2(0.50 + sin(t * 0.55) * 0.12, 0.52 + cos(t * 0.5) * 0.10);

    vec3 col = cCream;
    col = mix(col, cApricot, smoothstep(0.78, 0.0, distance(warped, p1)) * 0.82);
    col = mix(col, cLilac,   smoothstep(0.80, 0.0, distance(warped, p2)) * 0.78);
    col = mix(col, cGlacier, smoothstep(0.78, 0.0, distance(warped, p3)) * 0.76);
    col = mix(col, cButter,  smoothstep(0.74, 0.0, distance(warped, p4)) * 0.72);
    col = mix(col, cSeafoam, smoothstep(0.72, 0.0, distance(warped, p5)) * 0.55);

    // Keep left copy legibility high & blend gently into canvas at bottom
    float bottomFade = smoothstep(0.0, 0.28, uv.y);
    float lightWash = mix(0.22, 0.52, uSubtle);
    col = mix(col, cCanvas, lightWash);
    col = mix(cCanvas, col, bottomFade);

    // Tiny dither to eliminate 8-bit gradient banding
    float grain = (hash(gl_FragCoord.xy) - 0.5) * 0.012;
    gl_FragColor = vec4(col + grain, 1.0);
  }
`;

export function WebGLMeshGradient({ className, intensity = 'hero' }: WebGLMeshGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: Renderer | null = null;
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let disposed = false;

    try {
      renderer = new Renderer({
        alpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    const gl = renderer.gl;
    if (!gl) {
      setFallbackActive(true);
      return;
    }

    const canvas = gl.canvas;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const pointerTarget = { x: 0.52, y: 0.56 };
    const pointerCurrent = { x: 0.52, y: 0.56 };

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 1.4 },
        uPointer: { value: [pointerCurrent.x, pointerCurrent.y] },
        uResolution: { value: [container.clientWidth || 1, container.clientHeight || 1] },
        uSubtle: { value: intensity === 'subtle' ? 1.0 : 0.0 },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
      renderer.render({ scene: mesh });
    };

    resize();

    const startTime = performance.now();
    const renderFrame = (now: number) => {
      if (disposed || !renderer) return;
      if (isVisible && isTabVisible && !prefersReduced) {
        pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.045;
        pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.045;
        program.uniforms.uTime.value = 1.4 + (now - startTime) * 0.001;
        program.uniforms.uPointer.value = [pointerCurrent.x, pointerCurrent.y];
        renderer.render({ scene: mesh });
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerTarget.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerTarget.y = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (prefersReduced) {
      renderer.render({ scene: mesh });
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        fallbackActive && 'mesh-fallback',
        className
      )}
    />
  );
}
