"use client";

import { useEffect, useRef } from "react";

/**
 * The cubes in the hero. The picture itself is a plain <img>; where WebGL 2 is available a canvas on top bends
 * the same picture so that every cube floats on its own, light runs along the ring and the star glints.
 * No motion with "reduce motion", while the hero is off screen, or while the tab is hidden.
 * To switch the animation off, put the <img> back into Hero.tsx in place of <HeroCluster />.
 */
const SRC = "/img/cluster.webp";
const W = 1200;
const H = 1117;
/** Room around the picture for cubes that float past its edge, as a share of its size. Same as in responsive.css. */
const PAD = 0.05;

/** x, y, radius (picture px), depth for the pointer, own rhythm. The last two are the ends of the ring. */
const BODIES = [
  [670, 170, 200, 1.1, 0.0],
  [335, 305, 140, 0.5, 1.9],
  [325, 585, 200, 1.4, 3.4],
  [640, 490, 230, 0.9, 5.1],
  [905, 370, 140, 0.4, 2.6],
  [950, 660, 150, 0.7, 4.3],
  [510, 790, 190, 0.8, 0.9],
  [740, 870, 140, 1.0, 5.8],
  [1110, 330, 140, 0.8, 1.2],
  [120, 820, 130, 0.8, 1.2],
];
const CENTER = [620, 540];

/** The visible part of the ring, from behind the green cube round the front to behind the white one. */
const RING = [[880, 255], [950, 224], [1030, 216], [1105, 240], [1150, 300], [1140, 370], [1085, 450], [1005, 522], [900, 603], [775, 688], [640, 757], [500, 815], [355, 865], [230, 892], [140, 885], [86, 840], [82, 775], [135, 706]];
const TAIL = 10;

const VERT = `#version 300 es
in vec2 a; out vec2 v;
void main(){ v = a * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D tex;
uniform vec4 body[${BODIES.length}]; // x, y, radius, unused
uniform vec2 move[${BODIES.length}];
uniform vec3 light[${TAIL}]; // x, y, strength
uniform float glow, glint, sweep;
const vec2 SIZE = vec2(${W}., ${H}.);
void main(){
  vec2 p = (v * ${(1 + 2 * PAD).toFixed(2)} - ${PAD.toFixed(2)}) * SIZE;
  vec2 d = vec2(0.); float sum = .05;
  for (int i = 0; i < ${BODIES.length}; i++) {
    vec2 q = (p - body[i].xy) / body[i].z;
    float w = exp(-3.2 * dot(q, q));
    d += w * move[i]; sum += w;
  }
  vec2 s = p - d / sum;
  vec2 uv = s / SIZE;
  vec2 in01 = step(vec2(0.), uv) * step(uv, vec2(1.));
  vec4 c = texture(tex, uv) * in01.x * in01.y;
  // light on the ring
  float l = 0.;
  for (int i = 0; i < ${TAIL}; i++) { vec2 q = s - light[i].xy; l += light[i].z * exp(-dot(q, q) / 420.); }
  // the lime cube breathes
  vec2 g = (s - vec2(640., 480.)) / 210.;
  float core = exp(-1.6 * dot(g, g)) * glow;
  // the star: a soft halo and four thin rays
  vec2 r = s - vec2(705., 487.);
  r = mat2(.985, -.17, .17, .985) * r;
  float star = exp(-dot(r, r) / 2600.) * .5 + exp(-abs(r.x) / 95. - abs(r.y) / 5.) + exp(-abs(r.y) / 95. - abs(r.x) / 5.);
  // a wide reflection passing over the glass
  float band = (s.x * .82 + s.y * .57 - sweep) / 70.;
  float shine = exp(-band * band) * .2 * smoothstep(.7, 1., c.a);
  vec3 add = vec3(1., 1., .86) * min(l, 1.) + vec3(.62, .85, .05) * core + vec3(1.) * star * glint + vec3(1.) * shine;
  o = vec4(min(c.rgb + add * c.a, vec3(c.a)), c.a);
}`;

/** Point of the ring at 0…1 (Catmull–Rom through RING). */
function ringAt(k: number) {
  const f = k * (RING.length - 1);
  const i = Math.min(Math.floor(f), RING.length - 2);
  const t = f - i;
  const at = (n: number) => RING[Math.max(0, Math.min(RING.length - 1, n))];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t));
}

function start(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.bindAttribLocation(prog, 0, "a");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const at = (n: string) => gl.getUniformLocation(prog, n);
  const u = { move: at("move"), light: at("light"), glow: at("glow"), glint: at("glint"), sweep: at("sweep") };
  gl.uniform4fv(at("body"), BODIES.flatMap(([x, y, r]) => [x, y, r, 0]));

  const root = canvas.parentElement!;
  const move = new Float32Array(BODIES.length * 2);
  const light = new Float32Array(TAIL * 3);
  const aim = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let time = 0;
  let last = 0;
  let raf = 0;
  let seen = true;

  const resize = () => {
    const w = Math.min(1320, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    const h = Math.round((w * canvas.clientHeight) / Math.max(1, canvas.clientWidth));
    if (!w || (canvas.width === w && canvas.height === h)) return;
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  };

  const frame = (ms: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (ms - (last || ms)) / 1000);
    last = ms;
    time += dt;
    // starts exactly as the still picture and grows into the movement
    const k = Math.min(1, time / 2.2);
    const amp = k * k * (3 - 2 * k);
    const ease = 1 - Math.exp(-dt * 4);
    now.x += (aim.x - now.x) * ease;
    now.y += (aim.y - now.y) * ease;
    const bob = Math.sin(time * 1.15) * 13;
    BODIES.forEach(([x, y, , depth, ph], i) => {
      const dx = x - CENTER[0];
      const dy = y - CENTER[1];
      const len = Math.hypot(dx, dy) || 1;
      const ring = i >= BODIES.length - 2;
      const out = ring ? 0 : (0.5 + 0.5 * Math.sin(time * 0.8 + ph * 0.35)) * Math.min(1, len / 200) * 9;
      const own = ring ? 0 : 3.5;
      move[i * 2] = amp * ((dx / len) * out + Math.cos(time * 0.9 + ph) * own * 0.6 + now.x * (9 + 4 * depth));
      move[i * 2 + 1] = amp * (bob + (dy / len) * out + Math.sin(time * 1.3 + ph) * own + now.y * (7 + 3 * depth));
    });
    const run = ((time - 1) % 5.6) / 3.4; // 3.4 s along the ring, then a pause
    for (let i = 0; i < TAIL; i++) {
      const pos = run - i * 0.011;
      const on = pos > 0 && pos < 1 && time > 1;
      const [x, y] = on ? ringAt(pos) : [0, 0];
      light[i * 3] = x;
      light[i * 3 + 1] = y;
      light[i * 3 + 2] = on ? 0.62 * (1 - i / TAIL) * Math.min(1, pos * 12, (1 - pos) * 12) : 0;
    }
    const blink = ((time + 1.5) % 4.2) / 1.1;
    gl.uniform2fv(u.move, move);
    gl.uniform3fv(u.light, light);
    gl.uniform1f(u.glow, amp * (0.16 + 0.16 * Math.sin(time * 1.6)));
    gl.uniform1f(u.glint, amp * (blink < 1 ? Math.sin(blink * Math.PI) ** 2 * 0.9 : 0));
    gl.uniform1f(u.sweep, -200 + (((time + 3) % 7.5) / 2.6) * 2100);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!root.classList.contains("is-live")) root.classList.add("is-live");
  };

  const play = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (seen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    aim.x = (e.clientX / innerWidth) * 2 - 1;
    aim.y = (e.clientY / innerHeight) * 2 - 1;
  };
  const onLost = () => {
    cancelAnimationFrame(raf);
    seen = false;
    root.classList.remove("is-live");
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    play();
  });
  const ro = new ResizeObserver(resize);
  resize();
  io.observe(canvas);
  ro.observe(canvas);
  document.addEventListener("visibilitychange", play);
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("webglcontextlost", onLost);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", play);
    window.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("webglcontextlost", onLost);
    root.classList.remove("is-live");
  };
}

export default function HeroCluster() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    img.current!.decode().then(
      () => {
        if (!gone) stop = start(canvas.current!, img.current!);
      },
      () => {},
    );
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div className="hero__cubes" aria-hidden="true">
      <img ref={img} className="hero__cluster" src={SRC} alt="" />
      <canvas ref={canvas} />
    </div>
  );
}
