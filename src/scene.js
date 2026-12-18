// The scroll scene: a giant matchbox you travel into.
// Loaded on its own, so the page still works if this file or WebGL fails.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { labelCanvas, INK } from './labels.js';

const clamp = (v) => Math.min(1, Math.max(0, v));
const seg = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// Scroll positions where each beat of text rests
const HOLDS = [0, 0.215, 0.5, 0.685, 1];
const DARK_IN = 0.385, DARK_OUT = 0.82;
const PINK = '#f291b2', DEEP = '#0f1730';

const canvasTexture = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

function start({ wrapper, canvas, words }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose?.(); pmrem.dispose();
  const pink = new THREE.Color(PINK), deep = new THREE.Color(DEEP);
  scene.background = pink.clone();

  // ---------- materials ----------
  const grain = canvasTexture(256, 256, (g, w, h) => {
    const d = g.createImageData(w, h);
    for (let i = 0; i < d.data.length; i += 4) { const v = 150 + Math.random() * 90; d.data.set([v, v, v, 255], i); }
    g.putImageData(d, 0, 0);
  });
  grain.colorSpace = THREE.NoColorSpace; grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  const wood = canvasTexture(64, 1024, (g, w, h) => {
    g.fillStyle = '#eccb94'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) {
      g.strokeStyle = `rgba(${150 + Math.random() * 40},${100 + Math.random() * 30},50,${0.08 + Math.random() * 0.22})`;
      g.lineWidth = 0.5 + Math.random() * 2; const x = Math.random() * w;
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 6, h * 0.3, x - 6, h * 0.6, x + 3, h); g.stroke();
    }
  });
  const striker = canvasTexture(384, 1300, (g, w, h) => {
    g.fillStyle = INK.vermilion; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4a2420'; g.fillRect(44, 0, w - 88, h);
    for (let y = 8; y < h; y += 15) for (let x = 54; x < w - 50; x += 15) {
      g.fillStyle = Math.random() > 0.5 ? '#5f332d' : '#371815';
      g.beginPath(); g.arc(x + ((y / 15) % 2) * 7, y, 4.6, 0, 7); g.fill();
    }
    g.strokeStyle = 'rgba(251,214,190,.28)'; // scratches from earlier matches
    for (let i = 0; i < 26; i++) { g.lineWidth = 1 + Math.random() * 3; const x = 70 + Math.random() * (w - 150), y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.random() * 46, y + 90 + Math.random() * 150); g.stroke(); }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.78, roughnessMap: grain, envMapIntensity: 0.32, ...o });
  const card = std({ color: '#d9b98b' });
  const red = std({ color: INK.vermilion });
  const trayBlue = std({ color: '#1d2c5e', roughnessMap: null });
  const trayDeep = new THREE.MeshBasicMaterial({ color: DEEP });
  const stickMat = std({ map: wood, roughness: 0.85 });
  const headMat = std({ color: '#c9231a', roughness: 0.62, bumpMap: grain, bumpScale: 1.6 });
  const labelMat = std({ color: '#ffffff', roughness: 0.6 });
  const strikerMat = std({ map: striker, roughness: 0.95 });

  // ---------- the box ----------
  const outside = new THREE.Group(); scene.add(outside);
  const box = new THREE.Group(); outside.add(box);
  const add = (parent, geo, mat, x, y, z, shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  };
  const W = 3.7, H = 5.18, D = 1.5, T = 0.055;
  const face = (front) => [red, red, card, card, front ? labelMat : card, front ? card : red];
  add(box, new THREE.BoxGeometry(W, H, T), face(true), 0, 0, D / 2);
  add(box, new THREE.BoxGeometry(W, H, T), face(false), 0, 0, -D / 2);
  add(box, new THREE.BoxGeometry(T, H, D), [strikerMat, card, card, card, red, red], W / 2 - T / 2, 0, 0);
  add(box, new THREE.BoxGeometry(T, H, D), [card, strikerMat, card, card, red, red], -W / 2 + T / 2, 0, 0);

  const tray = new THREE.Group(); box.add(tray);
  const tw = W - 0.17, td = D - 0.17, th = H - 0.04;
  add(tray, new THREE.BoxGeometry(tw, th, T), trayDeep, 0, 0, -td / 2 + 0.03);
  add(tray, new THREE.BoxGeometry(T, th, td), trayBlue, tw / 2 - T / 2, 0, 0);
  add(tray, new THREE.BoxGeometry(T, th, td), trayBlue, -tw / 2 + T / 2, 0, 0);
  add(tray, new THREE.BoxGeometry(tw, T, td), trayBlue, 0, th / 2 - T / 2, 0);
  add(tray, new THREE.BoxGeometry(tw, T, td), trayBlue, 0, -th / 2 + T / 2, 0);

  const makeMatch = (length, size) => {
    const g = new THREE.Group();
    const stick = add(g, new THREE.BoxGeometry(size, length, size), stickMat, 0, -length / 2, 0);
    const pts = [];
    for (let i = 0; i <= 18; i++) { const t = i / 18; const a = Math.PI * t; pts.push(new THREE.Vector2(size * 0.94 * Math.pow(Math.sin(a), 0.86) * (1 - 0.1 * Math.cos(a) * -1) + 0.0001, size * (-Math.cos(a) * 1.32 - 0.45))); }
    const head = add(g, new THREE.LatheGeometry(pts, 26), headMat, 0, 0, 0);
    g.userData = { stick, head };
    return g;
  };
  // Rows of matches. The camera slips between the middle ones.
  const matches = [];
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 10; i++) {
    const m = makeMatch(4.45, 0.19);
    const x = (i - 4.5) * 0.335 + (rnd() - 0.5) * 0.05;
    m.position.set(x, 2.12 - rnd() * 0.16, -0.36 + row * 0.34);
    m.rotation.set(0, rnd() * 1.5, (rnd() - 0.5) * 0.025);
    m.userData.x = x; m.userData.r = m.rotation.z;
    tray.add(m); matches.push(m);
  }

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: '#8d1f4c', opacity: 0.42 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -H / 2; floor.receiveShadow = true; outside.add(floor);

  const sun = new THREE.DirectionalLight('#fff3dd', 2.15);
  sun.position.set(-5.5, 9, 7.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 12, bottom: -12, near: 1, far: 40 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  const fill = new THREE.HemisphereLight('#ffe9ee', '#d1547f', 0.85);
  outside.add(sun, fill);

  // ---------- inside the dark ----------
  const inside = new THREE.Group(); scene.add(inside);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(26, 16.25), std({
    color: '#ffffff', roughness: 0.9, envMapIntensity: 0,
    map: canvasTexture(2048, 1280, (g, w, h) => {
      g.fillStyle = INK.ink; g.fillRect(0, 0, w, h);
      g.font = '74px Shrikhand, Georgia, serif'; g.textBaseline = 'middle';
      for (let r = 0; r < 14; r++) {
        g.fillStyle = [INK.paper, INK.marigold, INK.pink][r % 3];
        let x = -((r * 97) % 260), n = (r * 4) % words.length;
        while (x < w) { g.fillText(words[n], x, 48 + r * 92); x += g.measureText(words[n]).width + 46; n = (n + 1) % words.length; }
      }
    }),
  }));
  wall.position.set(0, 0.4, -3.1); inside.add(wall);
  const wallDark = new THREE.Color('#000000'), white = new THREE.Color('#ffffff');
  wall.material.emissive.set(DEEP); wall.material.toneMapped = false;

  const left = makeMatch(8, 0.34), right = makeMatch(8, 0.34);
  const burntMat = [headMat.clone(), headMat.clone()];
  left.userData.head.material = burntMat[0]; right.userData.head.material = burntMat[1];
  inside.add(left, right);
  const moon = new THREE.DirectionalLight('#b9c8ff', 1.1); moon.position.set(2, 6, 5); inside.add(moon);
  const fire = new THREE.PointLight('#ffb65c', 0, 22, 1.7); inside.add(fire);

  const flameMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, k: { value: 0 } },
    vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 u; uniform float t,k;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){
        vec2 p=vec2((u.x-.5)*2.,u.y);
        float sway=(n(vec2(p.y*2.2-t*1.5,t*.35))-.5)*.75*p.y + (n(vec2(p.y*6.-t*3.4,4.))-.5)*.2*p.y;
        p.x+=sway;
        float y=p.y/max(k,.001);
        float width=.60*pow(max(1.-y,0.),.95)*pow(clamp(y*2.6+.12,0.,1.),.6)*1.12;
        float d=abs(p.x)/max(width,.0001);
        float body=(1.-smoothstep(.80,1.02,d))*step(y,1.);
        float heat=1.02-d*.74-y*.62;
        vec3 c=mix(vec3(.86,.14,.05),vec3(1.,.50,.06),smoothstep(.08,.38,heat));
        c=mix(c,vec3(1.,.80,.30),smoothstep(.34,.62,heat));
        c=mix(c,vec3(1.,.97,.84),smoothstep(.60,.86,heat));
        c=mix(c,vec3(.96,.46,.10),(1.-smoothstep(.02,.20,y))*.75);
        gl_FragColor=vec4(c,body*smoothstep(0.,.06,k)*smoothstep(.0,.11,y));
        #include <colorspace_fragment>
      }`,
  });
  const flame = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 3.1), flameMat); flame.renderOrder = 5; inside.add(flame);

  // Smoke once the flame dies
  const smokeTex = canvasTexture(128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(214,222,255,.55)'); r.addColorStop(1, 'rgba(214,222,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
  const puffs = Array.from({ length: 12 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, depthWrite: false, opacity: 0 }));
    s.userData.i = i / 12; inside.add(s); return s;
  });

  // ---------- camera ----------
  const V = (...a) => new THREE.Vector3(...a);
  let phone = false, width = 1, height = 1;
  const path = [ // q, position, target
    [0, V(0, 0.9, 13.2), V(0, 0, 0)],
    [0.5, V(0.3, 4.1, 14), V(0, 1.75, 0)],
    [0.72, V(0.1, 5.2, 8.4), V(0, 3.9, 0)],
    [0.88, V(0, 5.08, 3.2), V(0, 4.95, 0)],
    [1, V(0, 5.02, 0.1), V(0, 5.02, -2)],
  ];
  const pos = V(), look = V();
  const along = (q) => {
    let i = 0; while (i < path.length - 2 && q > path[i + 1][0]) i++;
    const t = clamp((q - path[i][0]) / (path[i + 1][0] - path[i][0]));
    const e = i === 0 ? t * t * (3 - 2 * t) : t;
    pos.lerpVectors(path[i][1], path[i + 1][1], e); look.lerpVectors(path[i][2], path[i + 1][2], e);
  };

  let shiftX = 0, shiftY = 0;
  function draw(p, time, mx, my) {
    const isInside = p > DARK_IN && p < DARK_OUT;
    outside.visible = !isInside; inside.visible = isInside;
    const back = p >= DARK_OUT;
    const q = back ? 1 - (p - DARK_OUT) / (0.965 - DARK_OUT) : p / DARK_IN;

    if (!isInside) {
      const c = clamp(q);
      along(c);
      const open = seg(c, 0.1, 0.46);
      tray.position.y = open * 3.0;
      const part = seg(c, 0.74, 0.96);
      for (const m of matches) {
        const side = m.userData.x < 0 ? -1 : 1;
        const close = Math.max(0, 1 - Math.abs(m.userData.x) / 1.7);
        m.position.x = m.userData.x + side * part * (phone ? 0.5 : 1) * (0.36 * close + 0.05);
        m.rotation.z = m.userData.r - side * part * 0.05 * close;
      }
      const face2 = 1 - seg(c, 0.5, 0.78);
      box.rotation.y = (back ? -0.42 : 0.46) * face2 + mx * 0.09 * face2;
      box.rotation.x = my * 0.035 * face2;
      const far = phone ? mix(height < 740 ? 1.9 : 1.56, 1, seg(c, 0.58, 0.9)) : 1;
      pos.sub(look).multiplyScalar(far).add(look);
      const free = 1 - seg(c, 0.46, 0.82);
      shiftX = phone ? 0 : 0.235 * free;
      shiftY = phone ? mix(height < 740 ? 0.21 : 0.17, 0.15, seg(c, 0.1, 0.4)) * free : 0;
      scene.background.copy(pink);
      scene.environmentIntensity = 0.8;
    } else {
      const meet = seg(p, 0.37, 0.6), lit = seg(p, 0.6, 0.64), out = seg(p, 0.755, 0.8);
      const gap = mix(phone ? 1.15 : 3.4, 0.3, meet);
      const y = phone ? 0.05 : 0.2;
      left.position.set(-gap, y, 0); left.rotation.set(0, 0, -1.2);
      right.position.set(gap, y, 0); right.rotation.set(0, 0, 1.2);
      const burn = seg(p, 0.64, 0.76);
      burntMat.forEach((m) => { m.color.set('#c9231a').lerp(new THREE.Color('#17100f'), burn); m.emissive.set('#ff4a12'); m.emissiveIntensity = lit * (1 - burn * 0.75) * (1 - out) * 0.9 + out * (1 - seg(p, 0.79, 0.818)) * 0.7; });
      const flick = reduced.matches ? 1 : 0.93 + 0.07 * Math.sin(time * 11) * Math.sin(time * 7.3 + 1);
      const k = lit * (1 - out);
      wall.material.color.copy(wallDark).lerp(white, k); wall.material.emissiveIntensity = 0.72 - k * 0.5;
      flame.position.set(0, y + 1.3, 0.42); flame.visible = k > 0.01;
      flameMat.uniforms.k.value = k * (0.94 + 0.06 * flick); flameMat.uniforms.t.value = reduced.matches ? 2 : time;
      fire.position.set(0.05, y + 1.5, 0.9); fire.intensity = k * 78 * flick;
      for (const s of puffs) {
        const life = (s.userData.i + (reduced.matches ? 0 : time * 0.16)) % 1;
        s.position.set(Math.sin(life * 7 + s.userData.i * 3) * 0.25 * life, y + 0.25 + life * 3.2, 0.2);
        s.scale.setScalar(0.25 + life * 1.2); s.material.opacity = out * (1 - life) * 0.4;
      }
      scene.background.copy(deep); scene.environmentIntensity = 0.1;
      const push = seg(p, 0.6, 0.76);
      pos.set(mx * 0.3, 0.7 + my * 0.12, (phone ? 10.5 : 9.4) - push * 0.9); look.set(0, 0.85, 0);
      shiftX = 0; shiftY = phone ? 0.04 : 0.02;
    }
    camera.position.copy(pos); camera.lookAt(look);
    camera.setViewOffset(width, height, -shiftX * width, -shiftY * height, width, height);
    renderer.render(scene, camera);
  }

  // ---------- loop ----------
  const resize = () => {
    width = canvas.clientWidth || innerWidth; height = canvas.clientHeight || innerHeight;
    phone = width / height < 0.9;
    renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
  };
  let progress = 0, last = 0, visible = false, running = false, fresh = true, mx = 0, my = 0, tx = 0, ty = 0, raf = 0;
  const frame = (now) => {
    if (!visible) { running = false; return; }
    const r = wrapper.getBoundingClientRect();
    const target = clamp(-r.top / Math.max(1, r.height - innerHeight));
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
    if (reduced.matches) progress = HOLDS.reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));
    else if (fresh) progress = target;
    else progress += (target - progress) * (1 - Math.exp(-6 * dt));
    fresh = false;
    if (!reduced.matches) { mx += (tx - mx) * (1 - Math.exp(-5 * dt)); my += (ty - my) * (1 - Math.exp(-5 * dt)); }
    wrapper.style.setProperty('--p', progress.toFixed(4));
    let beat = 0; const edges = [0.1, 0.36, 0.58, 0.8];
    for (const e of edges) if (progress > e) beat++;
    const between = !reduced.matches && ((progress > 0.1 && progress < 0.15) || (progress > 0.262 && progress < 0.395) || (progress > 0.565 && progress < 0.61) || (progress > 0.775 && progress < 0.945));
    wrapper.dataset.beat = between ? 'none' : String(beat);
    wrapper.dataset.dark = String(progress > 0.345 && progress < 0.842);
    draw(progress, now / 1000, mx, my);
    raf = requestAnimationFrame(frame);
  };
  const watcher = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !running) { running = fresh = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  });
  const onMove = (e) => { if (e.pointerType === 'mouse') { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; } };
  resize(); addEventListener('resize', resize); addEventListener('pointermove', onMove, { passive: true });

  return labelCanvas('brand', 1024).then((c) => {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    labelMat.map = t; labelMat.needsUpdate = true;
    // Compile both worlds now, so the dark half doesn't stutter on arrival
    outside.visible = inside.visible = true; renderer.compile(scene, camera);
    watcher.observe(wrapper);
    return () => {
      watcher.disconnect(); cancelAnimationFrame(raf); visible = false;
      removeEventListener('resize', resize); removeEventListener('pointermove', onMove);
      scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((m) => { m?.map?.dispose(); m?.dispose?.(); }); });
      scene.environment?.dispose(); renderer.dispose();
    };
  });
}

window.SafetyMatchScene = { start };
