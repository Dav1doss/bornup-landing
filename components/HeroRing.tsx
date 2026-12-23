"use client";

import { useEffect, useRef } from "react";

/**
 * The hero picture with a spark that circles the ring at an even speed: round the front, behind the white cube,
 * unseen behind the others (meanwhile the star on the lime cube flares, blinks and goes down), and out again from
 * behind the green cube, along the same line.
 * The picture is a plain, still <img>; a WebGL 2 canvas on top adds only the light, once the page has loaded.
 * No light with "reduce motion"; it stops while the hero is off screen or the tab is hidden.
 */
const srcSet = (type: string) => [640, 840, 1200].map((w) => `/img/cluster-${w}.${type} ${w}w`).join(", ");
/** Phones have 3 pixels per point, but 2 are enough for this picture. */
const SIZES = "(max-width: 767px) 62vw, 610px";
const W = 1200;
const H = 1117;
const STAR = [705, 487];
/** The whole ring, closed: the visible front from the green cube to the white one, then its hidden back. */
const RING = [
  [880, 254], [950, 226], [1030, 218], [1105, 240], [1150, 300], [1140, 370], [1085, 450], [1005, 522], [900, 603], [775, 688], [640, 757], [500, 815], [355, 865], [230, 892], [140, 885], [86, 840], [82, 775], [135, 706],
  [215, 632], [320, 556], [440, 482], [560, 412], [680, 346], [785, 294],
];
const TAIL = 12;
/** Seconds for one lap. The front takes about two thirds of it. */
const LAP = 5.2;
/** Brightness of the star by the share of the lap: dark until the spark and its whole tail are behind the cubes (0.76), dark again before it comes out. */
const FLARE = [[0, 0], [0.76, 0], [0.795, 0.6], [0.825, 0.2], [0.855, 0.6], [0.88, 0.28], [0.905, 0.52], [0.955, 0], [1, 0]];

const VERT = `#version 300 es
in vec2 a; out vec2 v;
void main(){ v = a * .5 + .5; v.y = 1. - v.y; gl_Position = vec4(a, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D tex;
uniform vec3 light[${TAIL}]; // x, y, strength
uniform vec4 head; // x, y, size of the rays, strength
uniform float flare;
float rays(vec2 q, float len, float w) {
  q = abs(mat2(.985, -.17, .17, .985) * q);
  return exp(-q.x / len - q.y / w) + exp(-q.y / len - q.x / w);
}
void main(){
  vec2 p = v * vec2(${W}., ${H}.);
  float solid = texture(tex, v).a;
  // the two edges the ring goes behind: the bottom of the white cube and the right side of the green one
  float white = smoothstep(-1.5, 1.5, 690. + .64 * (p.x - 130.) - p.y) * step(560., p.y) * step(p.x, 300.) * step(112., p.x);
  float green = smoothstep(-1.5, 1.5, p.y - 238. - .8 * max(p.x - 880., 0.)) * step(p.y, 440.) * step(p.x, 1004.);
  float open = 1. - max(white, green);
  float l = 0.;
  for (int i = 0; i < ${TAIL}; i++) { vec2 q = p - light[i].xy; l += light[i].z * exp(-dot(q, q) / 420.); }
  vec2 h = p - head.xy;
  float spark = head.w * (rays(h, head.z, 4.5) + exp(-dot(h, h) / 160.));
  l *= open;
  spark *= open;
  vec2 s = p - vec2(${STAR[0]}., ${STAR[1]}.);
  float r2 = dot(s, s);
  float halo = flare * exp(-r2 / 9000.);
  float star = flare * (rays(s, 70., 6.) * .9 + exp(-r2 / 1500.) * .6);
  // low alpha = the light is added to the picture under the canvas; a little lime keeps the spark visible on white
  vec3 add = vec3(1., 1., .86) * min(l + spark + star, 1.) + vec3(.55, .75, .1) * halo * .6;
  float a = min(1., spark + l * .5) * .35;
  o = vec4(min(add, vec3(1.)), a) * solid;
}`;

/** The ring as a smooth curve (closed Catmull–Rom): x, y, distance from the start (for an even speed), light (0 behind the cubes). */
const CURVE = (() => {
  const out: number[][] = [];
  let dist = 0;
  RING.forEach((b, i) => {
    const at = (n: number) => RING[(i + n + RING.length) % RING.length];
    const [a, c, d] = [at(-1), at(1), at(2)];
    for (let t = 0; t < 1; t += 1 / 12) {
      const [x, y] = [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t));
      const last = out[out.length - 1];
      if (last) dist += Math.hypot(x - last[0], y - last[1]);
      // goes out just after it slips under the white cube (18), comes on just before the edge of the green one (24)
      const n = i + t;
      out.push([x, y, dist, Math.min(1, Math.max(0, (18.6 - n) / 0.5, (n - 23.3) / 0.5))]);
    }
  });
  out.push([...RING[0], dist + Math.hypot(RING[0][0] - out[out.length - 1][0], RING[0][1] - out[out.length - 1][1]), 1]);
  return out;
})();

/** Point of the ring and its light at the given share of the lap; any number, the ring has no ends. */
function pointAt(share: number) {
  const dist = (share - Math.floor(share)) * CURVE[CURVE.length - 1][2];
  const i = Math.max(1, CURVE.findIndex((p) => p[2] >= dist));
  const [a, b] = [CURVE[i - 1], CURVE[i]];
  const k = (dist - a[2]) / (b[2] - a[2] || 1);
  return [0, 1, 3].map((n) => a[n] + (b[n] - a[n]) * k);
}

function flareAt(t: number) {
  const i = Math.max(1, FLARE.findIndex(([at]) => at >= t));
  const [[t0, a], [t1, b]] = [FLARE[i - 1], FLARE[i]];
  const k = Math.min(1, (t - t0) / (t1 - t0));
  return a + (b - a) * k * k * (3 - 2 * k);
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
  const uLight = gl.getUniformLocation(prog, "light");
  const uHead = gl.getUniformLocation(prog, "head");
  const uFlare = gl.getUniformLocation(prog, "flare");

  const light = new Float32Array(TAIL * 3);
  let time = LAP * 0.965; // the show opens with the spark coming out from behind the green cube, at the top
  let last = 0;
  let raf = 0;
  let seen = true;

  const resize = () => {
    // soft light needs no retina pixels
    const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.5));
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
    const lap = (time / LAP) % 1;
    for (let i = 0; i < TAIL; i++) {
      const [x, y, on] = pointAt(lap - i * 0.0065);
      light.set([x, y, 0.55 * on * (1 - i / TAIL)], i * 3);
    }
    const [x, y, on] = pointAt(lap);
    gl.uniform3fv(uLight, light);
    gl.uniform4f(uHead, x, y, 15 + 3 * Math.sin(time * 9), on * 0.9);
    gl.uniform1f(uFlare, flareAt(lap));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const play = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (seen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const onLost = () => {
    cancelAnimationFrame(raf);
    seen = false;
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
  canvas.addEventListener("webglcontextlost", onLost);
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", play);
    canvas.removeEventListener("webglcontextlost", onLost);
  };
}

export default function HeroRing() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let idle = 0;
    // the light must not slow the page down: it waits until everything has loaded and the browser is free
    const go = () => {
      idle = window.setTimeout(() => {
        img.current?.decode().then(() => {
          if (idle) stop = start(canvas.current!, img.current!);
        }, () => {});
      }, 300);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      clearTimeout(idle);
      idle = 0;
      stop?.();
    };
  }, []);

  return (
    <div className="hero__cubes" aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet={srcSet("avif")} sizes={SIZES} />
        <img ref={img} className="hero__cluster" width={W} height={H} fetchPriority="high" srcSet={srcSet("webp")} sizes={SIZES} src="/img/cluster-1200.webp" alt="" />
      </picture>
      <canvas ref={canvas} />
    </div>
  );
}
