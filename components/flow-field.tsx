"use client"

import { useEffect, useRef } from "react"
import { Renderer, Program, Mesh, Triangle } from "ogl"

const vertex = /* glsl */ `#version 300 es
in vec2 uv;
in vec3 position;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
`

// Domain-warped noise, drawn as thin contour lines (every 5th one brighter), like an isobar / forecast map.
const fragment = /* glsl */ `#version 300 es
precision highp float;
uniform float uTime;
uniform float uAspect;
uniform float uIntensity;
uniform vec2 uMouse;
in vec2 vUv;
out vec4 fragColor;

vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm(vec2 p) {
  float a = 0.5; float s = 0.0;
  for (int i = 0; i < 3; i++) { s += a * snoise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uAspect, 1.0) * 1.7;
  vec2 m = (uMouse - 0.5) * vec2(uAspect, 1.0) * 1.7;
  float t = uTime * 0.045;

  // the pointer gently pushes the field aside
  vec2 dm = p - m;
  float dist = length(dm);
  p -= dm * exp(-dist * dist * 2.2) * 0.32;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  float f = fbm(p + 1.5 * q + vec2(t * 0.7, -t * 0.5));

  float v = f * 3.4;
  float g = abs(fract(v + 0.5) - 0.5);       // 0 on a line
  float w = fwidth(v);
  float thin = 1.0 - smoothstep(w * 0.4, w * 1.4, g);
  float major = 1.0 - min(1.0, abs(mod(floor(v + 0.5) + 60.0, 5.0)));
  float glow = exp(-g * 8.0) * 0.16 * (0.4 + 0.6 * major);

  vec3 warm = vec3(0.96, 0.79, 0.53);
  vec3 cool = vec3(0.50, 0.66, 0.96);
  vec3 col = mix(warm, cool, smoothstep(-0.35, 0.45, q.x));

  float a = thin * (0.2 + 0.8 * major) + glow;
  float mask = mix(0.0, 1.0, smoothstep(0.4, 0.86, uv.x)) * smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.82, uv.y);
  float o = a * mask * uIntensity;
  fragColor = vec4(col * o, o);
}
`

/** Hero backdrop: flowing contour lines that drift continuously and bend around the pointer. */
export function FlowField() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current
    if (!el) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const small = window.innerWidth < 768

    let renderer: Renderer
    try {
      renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, dpr: Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5) })
    } catch {
      return
    }
    const gl = renderer.gl
    if (!renderer.isWebgl2) return // contour AA needs derivatives; CSS haze remains as the fallback
    gl.clearColor(0, 0, 0, 0)
    el.appendChild(gl.canvas)
    gl.canvas.style.cssText = "width:100%;height:100%;display:block"

    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: { value: 18 },
        uAspect: { value: 1 },
        uIntensity: { value: small ? 0.5 : 0.9 },
        uMouse: { value: [0.7, 0.5] },
      },
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      renderer.setSize(w, h)
      program.uniforms.uAspect.value = w / Math.max(h, 1)
      if (reduce) renderer.render({ scene: mesh })
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    let tx = 0.7
    let ty = 0.5
    let mx = tx
    let my = ty
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = (e.clientX - r.left) / r.width
      ty = 1 - (e.clientY - r.top) / r.height
    }
    window.addEventListener("pointermove", onMove, { passive: true })

    let raf = 0
    let running = !reduce
    let visible = true
    const start = performance.now()
    const loop = (now: number) => {
      mx += (tx - mx) * 0.05
      my += (ty - my) * 0.05
      program.uniforms.uMouse.value = [mx, my]
      program.uniforms.uTime.value = 18 + (now - start) / 1000
      renderer.render({ scene: mesh })
      raf = running && visible && !document.hidden ? requestAnimationFrame(loop) : 0
    }
    const kick = () => {
      if (!raf && running && visible && !document.hidden) raf = requestAnimationFrame(loop)
    }
    if (running) raf = requestAnimationFrame(loop)

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      kick()
    })
    io.observe(el)
    document.addEventListener("visibilitychange", kick)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("visibilitychange", kick)
      gl.getExtension("WEBGL_lose_context")?.loseContext()
      gl.canvas.remove()
    }
  }, [])

  return <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0" />
}
