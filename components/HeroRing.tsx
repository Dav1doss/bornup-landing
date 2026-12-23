"use client";

import { useEffect, useRef } from "react";

/**
 * The hero picture with a spark that lives in it: the star on the lime cube flares, blinks and goes down, a spark
 * flies out of it, runs along the ring, goes behind the cubes, and the star flares again.
 * The picture is a plain, still <img>; a WebGL 2 canvas on top adds only the light, once the page has loaded.
 * No light with "reduce motion"; it stops while the hero is off screen or the tab is hidden.
 */
const srcSet = (type: string) => [640, 840, 1200].map((w) => `/img/cluster-${w}.${type} ${w}w`).join(", ");
/** Phones have 3 pixels per point, but 2 are enough for this picture. */
const SIZES = "(max-width: 767px) 62vw, 610px";
const W = 1200;
const H = 1117;
/** The way of the spark: out of the star, over the cubes to the ring, round the front, behind the white cube. */
const STAR = [705, 487];
const PATH = [STAR, [745, 400], [806, 316], [880, 255], [950, 224], [1030, 216], [1105, 240], [1150, 300], [1140, 370], [1085, 450], [1005, 522], [900, 603], [775, 688], [640, 757], [500, 815], [355, 865], [230, 892], [140, 885], [86, 840], [82, 775], [135, 706]];
const TAIL = 12;
/** Seconds: the flight, then the star flares, then it all starts again. */
const FLIGHT = 4.1;
const CYCLE = 6;
/** Brightness of the star by the second: it lights up, blinks twice, goes down as the spark leaves. */
const FLARE = [[0, 0.45], [0.5, 0], [4.15, 0], [4.55, 1], [4.75, 0.3], [4.95, 1], [5.12, 0.4], [5.35, 0.95], [6, 0.45]];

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
  float l = 0.;
  for (int i = 0; i < ${TAIL}; i++) { vec2 q = p - light[i].xy; l += light[i].z * exp(-dot(q, q) / 420.); }
  vec2 h = p - head.xy;
  float spark = head.w * (rays(h, head.z, 4.5) + exp(-dot(h, h) / 160.));
  vec2 s = p - vec2(${STAR[0]}., ${STAR[1]}.);
  float r2 = dot(s, s);
  float halo = flare * exp(-r2 / 9000.);
  float star = flare * (rays(s, 70., 6.) * .9 + exp(-r2 / 1500.) * .6);
  // low alpha = the light is added to the picture under the canvas; a little lime keeps the spark visible on white
  vec3 add = vec3(1., 1., .86) * min(l + spark + star, 1.) + vec3(.55, .75, .1) * halo * .6;
  float a = min(1., spark + l * .5) * .35;
  o = vec4(min(add, vec3(1.)), a) * solid;
}`;

/** Point of the way at 0…1 (Catmull–Rom through PATH). */
function pointAt(k: number) {
  const f = k * (PATH.length - 1);
  const i = Math.min(Math.floor(f), PATH.length - 2);
  const t = f - i;
  const at = (n: number) => PATH[Math.max(0, Math.min(PATH.length - 1, n))];
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  return [0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t));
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
  let time = 4; // the show opens with the star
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
    const t = time % CYCLE;
    const at = (t: number) => {
      const k = t / FLIGHT;
      return k > 0 && k < 1 ? [...pointAt(k), Math.min(1, k * 16, (1 - k) * 14)] : [0, 0, 0];
    };
    for (let i = 0; i < TAIL; i++) {
      const [x, y, on] = at(t - i * 0.036);
      light.set([x, y, 0.55 * on * (1 - i / TAIL)], i * 3);
    }
    const [x, y, on] = at(t);
    gl.uniform3fv(uLight, light);
    gl.uniform4f(uHead, x, y, 15 + 3 * Math.sin(time * 9), on * 0.9);
    gl.uniform1f(uFlare, flareAt(t));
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
