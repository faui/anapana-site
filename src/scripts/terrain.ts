// Real Sahyadri terrain in three.js: heights from open elevation data (baked into /terrain/sahyadri.png),
// basalt and monsoon-green shading, 100 m contour lines in brass, valley mist, light that moves from dawn to dusk.
import * as THREE from 'three';

export interface Marker { name: string; sub?: string; lon: number; lat: number; kind?: 'fort' | 'lake' | 'city' | 'area' | 'pass' | 'edge' }
export interface Stop { pos: [number, number, number]; look: [number, number, number] }
export interface TerrainOpts { mode: 'hero' | 'place'; markers?: Marker[]; stops?: Stop[]; route?: [number, number][]; onReady?: () => void }

const EXAG = 2.6;

function loadImage(src: string) { return new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }

export async function mountTerrain(host: HTMLElement, opts: TerrainOpts) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const low = (navigator.hardwareConcurrency || 8) <= 4 || matchMedia('(max-width: 700px)').matches;
  // Resolve the baked terrain relative to this module (served from /_astro/), so the
  // site also works when hosted under a sub-path.
  const here = new URL(/* @vite-ignore */ '.', import.meta.url);
  const at = (f: string) => new URL('../terrain/' + f, here).href;
  const [meta, img] = await Promise.all([fetch(at('sahyadri.json')).then((r) => r.json()), loadImage(at('sahyadri.png'))]);
  const cv = document.createElement('canvas'); cv.width = meta.width; cv.height = meta.height;
  const cx = cv.getContext('2d', { willReadFrequently: true })!; cx.drawImage(img, 0, 0);
  const px = cx.getImageData(0, 0, meta.width, meta.height).data;
  const SW = meta.width, SH = meta.height, heights = new Float32Array(SW * SH);
  for (let k = 0; k < SW * SH; k++) heights[k] = (px[k * 4] * 256 + px[k * 4 + 1]) * meta.scale;
  const wKm = meta.widthKm, hKm = meta.heightKm, B = meta.bounds;
  const hAt = (fx: number, fy: number) => { // fractional sample coords
    const x = Math.max(0, Math.min(SW - 1.001, fx)), y = Math.max(0, Math.min(SH - 1.001, fy)); const ax = Math.floor(x), ay = Math.floor(y), u = x - ax, v = y - ay;
    const a = heights[ay * SW + ax], b = heights[ay * SW + ax + 1], c = heights[(ay + 1) * SW + ax], d = heights[(ay + 1) * SW + ax + 1];
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
  };
  const toLocal = (lon: number, lat: number, lift = 0) => {
    const fx = (lon - B.west) / (B.east - B.west) * (SW - 1), fy = (B.north - lat) / (B.north - B.south) * (SH - 1);
    return new THREE.Vector3(fx / (SW - 1) * wKm - wKm / 2, (hAt(fx, fy) + lift) / 1000 * EXAG, fy / (SH - 1) * hKm - hKm / 2);
  };

  // geometry (downsampled on low-power devices)
  const step = low ? 2 : 1, GW = Math.floor((SW - 1) / step) + 1, GH = Math.floor((SH - 1) / step) + 1;
  const pos = new Float32Array(GW * GH * 3), water = new Float32Array(GW * GH), hgt = new Float32Array(GW * GH);
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const sx = i * step, sy = j * step, h = heights[sy * SW + sx], k = j * GW + i;
    pos[k * 3] = sx / (SW - 1) * wKm - wKm / 2; pos[k * 3 + 1] = h / 1000 * EXAG; pos[k * 3 + 2] = sy / (SH - 1) * hKm - hKm / 2; hgt[k] = h;
    // reservoirs are perfectly flat in the source data: flag them as water
    let flat = 0; if (sx > 1 && sy > 1 && sx < SW - 2 && sy < SH - 2) { const g = Math.abs(heights[sy * SW + sx + 2] - heights[sy * SW + sx - 2]) + Math.abs(heights[(sy + 2) * SW + sx] - heights[(sy - 2) * SW + sx]); flat = g < 0.9 && h > 450 && h < 720 ? 1 : 0; }
    water[k] = flat;
  }
  const idx: number[] = [];
  for (let j = 0; j < GH - 1; j++) for (let i = 0; i < GW - 1; i++) { const a = j * GW + i, b = a + 1, c = a + GW, d = c + 1; idx.push(a, c, b, b, c, d); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aWater', new THREE.BufferAttribute(water, 1));
  geo.setAttribute('aH', new THREE.BufferAttribute(hgt, 1));
  geo.setIndex(idx); geo.computeVertexNormals();

  const uniforms = {
    uSun: { value: new THREE.Vector3(-0.6, 0.35, -0.7).normalize() }, uSunCol: { value: new THREE.Color('#e8c98a') }, uAmb: { value: new THREE.Color('#33403f') },
    uFog: { value: new THREE.Color('#2a2f33') }, uFogD: { value: new THREE.Vector2(6, 42) }, uTime: { value: 0 }, uMist: { value: 1 }, uDay: { value: 0.15 }, uCam: { value: new THREE.Vector3() }, uHalf: { value: new THREE.Vector2(0, 0) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, extensions: { derivatives: true } as any,
    vertexShader: `
      attribute float aWater; attribute float aH; varying float vW; varying float vH; varying vec3 vN; varying vec3 vP;
      void main(){ vW=aWater; vH=aH; vN=normal; vec4 wp=modelMatrix*vec4(position,1.0); vP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: `
      uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uAmb; uniform vec3 uFog; uniform vec2 uFogD; uniform float uTime; uniform float uMist; uniform float uDay; uniform vec3 uCam; uniform vec2 uHalf;
      varying float vW; varying float vH; varying vec3 vN; varying vec3 vP;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      void main(){
        vec3 n=normalize(vN); float slope=1.0-n.y;
        vec3 lowGreen=vec3(0.13,0.24,0.18), green=vec3(0.20,0.34,0.24), olive=vec3(0.36,0.38,0.27), basalt=vec3(0.10,0.11,0.12), laterite=vec3(0.42,0.27,0.19);
        vec3 c=mix(lowGreen,green,smoothstep(80.0,600.0,vH));
        c=mix(c,olive,smoothstep(850.0,1250.0,vH)*0.7);
        c=mix(c,laterite,smoothstep(0.02,0.0,slope)*smoothstep(900.0,1100.0,vH)*0.35);
        c=mix(c,basalt,smoothstep(0.32,0.62,slope));
        c*=0.85+0.3*noise(vP.xz*3.0);
        float diff=max(dot(n,normalize(uSun)),0.0);
        float rim=pow(1.0-max(dot(n,normalize(uCam-vP)),0.0),3.0);
        vec3 col=c*(uAmb*1.3+uSunCol*diff*1.35)+uFog*rim*0.22;
        // water: still reservoirs with a sun glint
        if(vW>0.5){ vec3 v=normalize(uCam-vP); vec3 r=reflect(-normalize(uSun),vec3(0,1,0)); float g=pow(max(dot(v,r),0.0),60.0);
          col=mix(vec3(0.07,0.12,0.14),uFog,0.35)+uSunCol*g*0.9; }
        // contour lines every 100 m, brass, fading with distance
        float ch=vH/100.0; float w=fwidth(ch); float line=1.0-smoothstep(0.0,w*0.9,abs(fract(ch-0.5)-0.5));
        float dist=length(uCam-vP);
        col=mix(col,vec3(0.84,0.68,0.39),line*0.16*(1.0-smoothstep(6.0,26.0,dist))*(1.0-vW));
        // valley mist that drifts
        float mist=smoothstep(0.9,0.1,vP.y)*(0.55+0.45*noise(vP.xz*0.35+vec2(uTime*0.02,uTime*0.01)))*uMist;
        col=mix(col,uFog*1.15+vec3(0.04),mist*0.75);
        float f=smoothstep(uFogD.x,uFogD.y,dist);
        vec2 e=uHalf-abs(vP.xz); float edge=1.0-smoothstep(0.0,7.0,min(e.x,e.y));
        col=mix(col,uFog,clamp(max(f,edge)+0.0,0.0,1.0));
        gl_FragColor=vec4(col,1.0);
      }`
  });
  uniforms.uHalf.value.set(wKm / 2, hKm / 2);
  const mesh = new THREE.Mesh(geo, mat);
  const scene = new THREE.Scene(); scene.add(mesh);

  // route: draped dashed line
  if (opts.route && opts.route.length) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < opts.route.length - 1; i++) { const [a, b] = [opts.route[i], opts.route[i + 1]]; for (let t = 0; t < 1; t += 0.05) pts.push(toLocal(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 30)); }
    const last = opts.route[opts.route.length - 1]; pts.push(toLocal(last[0], last[1], 30));
    const lg = new THREE.BufferGeometry().setFromPoints(pts); const line = new THREE.Line(lg, new THREE.LineDashedMaterial({ color: 0xd6ae63, dashSize: 0.25, gapSize: 0.18, transparent: true, opacity: 0.95 }));
    line.computeLineDistances(); scene.add(line);
  }

  const renderer = new THREE.WebGLRenderer({ antialias: !low, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.25 : 1.75));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);

  // HTML markers
  const layer = document.createElement('div'); layer.className = 'tmarks'; host.appendChild(layer);
  const marks = (opts.markers || []).map((m) => {
    const el = document.createElement('div'); el.className = `tmark k-${m.kind || 'fort'}`; el.innerHTML = `<i></i><span><b>${m.name}</b>${m.sub ? `<small>${m.sub}</small>` : ''}</span>`; layer.appendChild(el);
    return { el, p: toLocal(m.lon, m.lat, m.kind === 'lake' ? 0 : 60) };
  });

  // light through one day: dawn → morning → noon → late afternoon → dusk
  const days = [
    { t: 0, sun: [1, 0.1, 0.25], sc: '#f0a874', amb: '#2e3438', fog: '#8c7466', sky: ['#161b22', '#8c7466'] },
    { t: .25, sun: [0.8, 0.4, 0.4], sc: '#f2d29a', amb: '#3c4846', fog: '#8f978c', sky: ['#33434a', '#8f978c'] },
    { t: .5, sun: [0.3, 0.75, 0.45], sc: '#e9dfc6', amb: '#3c4846', fog: '#a6b2ab', sky: ['#4e6369', '#a6b2ab'] },
    { t: .75, sun: [-0.7, 0.32, 0.35], sc: '#eaa66a', amb: '#3a3a3e', fog: '#8e6a55', sky: ['#2a2a36', '#8e6a55'] },
    { t: 1, sun: [-1, 0.05, 0.2], sc: '#a07ab0', amb: '#1c2026', fog: '#3a3046', sky: ['#0b0d12', '#3a3046'] }
  ];
  const ca = new THREE.Color(), cb = new THREE.Color();
  function setDay(d: number) {
    uniforms.uDay.value = d; let i = 1; while (i < days.length - 1 && d > days[i].t) i++;
    const a = days[i - 1], b = days[i], u = Math.min(1, Math.max(0, (d - a.t) / (b.t - a.t)));
    uniforms.uSun.value.set(a.sun[0] + (b.sun[0] - a.sun[0]) * u, a.sun[1] + (b.sun[1] - a.sun[1]) * u, a.sun[2] + (b.sun[2] - a.sun[2]) * u).normalize();
    uniforms.uSunCol.value.copy(ca.set(a.sc)).lerp(cb.set(b.sc), u); uniforms.uAmb.value.copy(ca.set(a.amb)).lerp(cb.set(b.amb), u); uniforms.uFog.value.copy(ca.set(a.fog)).lerp(cb.set(b.fog), u);
    const s0 = ca.set(a.sky[0]).lerp(cb.set(b.sky[0]), u).getStyle(); const s1 = new THREE.Color(a.sky[1]).lerp(new THREE.Color(b.sky[1]), u).getStyle();
    host.style.setProperty('--sky0', s0); host.style.setProperty('--sky1', s1); host.style.setProperty('--fog', uniforms.uFog.value.getStyle());
  }

  // camera paths
  const heroStops: Stop[] = [
    { pos: [19, 4.4, -9], look: [-2, 2.2, 8] },
    { pos: [10, 3.6, -1], look: [-4, 2.4, 10] }
  ];
  const stops = opts.stops || heroStops;
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), look = new THREE.Vector3();
  let progress = 0, target = 0, px0 = 0, py0 = 0, ptx = 0, pty = 0, visible = true, running = false;
  const ease = (t: number) => t * t * (3 - 2 * t);
  function placeCamera(p: number, t: number) {
    const seg = Math.min(stops.length - 2, Math.floor(p * (stops.length - 1))), u = ease(Math.min(1, p * (stops.length - 1) - seg));
    const a = stops[seg], b = stops[seg + 1];
    vA.fromArray(a.pos).lerp(vB.fromArray(b.pos), u); look.fromArray(a.look).lerp(vB.fromArray(b.look), u);
    const breath = reduce ? 0 : Math.sin(t * Math.PI * 2 / 10) * 0.12;
    camera.position.set(vA.x + px0 * 1.2, vA.y + breath + py0 * 0.4, vA.z);
    camera.lookAt(look); uniforms.uCam.value.copy(camera.position);
  }
  const tmp = new THREE.Vector3();
  function updateMarks() {
    const r = host.getBoundingClientRect();
    for (const m of marks) {
      tmp.copy(m.p).project(camera);
      const on = tmp.z < 1 && Math.abs(tmp.x) < 1.05 && Math.abs(tmp.y) < 1.05;
      const d = camera.position.distanceTo(m.p);
      m.el.style.opacity = on ? String(Math.max(0, Math.min(1, (60 - d) / 25))) : '0';
      m.el.style.transform = `translate3d(${((tmp.x + 1) / 2 * r.width).toFixed(1)}px, ${((1 - tmp.y) / 2 * r.height).toFixed(1)}px, 0)`;
    }
  }
  function resize() { const r = host.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%'; camera.aspect = r.width / Math.max(1, r.height); camera.fov = r.width < 700 ? 50 : 38; camera.updateProjectionMatrix(); }
  function frame(ms: number) {
    const t = ms / 1000; uniforms.uTime.value = t;
    progress += (target - progress) * (reduce ? 1 : 0.06); px0 += (ptx - px0) * 0.04; py0 += (pty - py0) * 0.04;
    if (opts.mode === 'hero') setDay(0.12 + progress * 0.3); else setDay(0.06 + progress * 0.74);
    placeCamera(progress, t); renderer.render(scene, camera); updateMarks();
  }
  function loop(ms: number) { if (!running) return; frame(ms); requestAnimationFrame(loop); }
  function start() { if (reduce) { frame(2000); return; } if (!running && visible) { running = true; requestAnimationFrame(loop); } }
  if (opts.mode === 'place') uniforms.uFogD.value.set(30, 95);
  resize(); setDay(0.12); frame(0); start();
  addEventListener('resize', () => { resize(); if (reduce) frame(2000); });
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) start(); else running = false; }).observe(host);
  if (!reduce && matchMedia('(pointer: fine)').matches) host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); ptx = (e.clientX - r.left) / r.width - .5; pty = (e.clientY - r.top) / r.height - .5; });
  opts.onReady?.();
  return { setProgress(p: number) { target = Math.max(0, Math.min(1, p)); if (reduce) frame(2000); }, toLocal };
}
