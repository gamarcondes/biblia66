// Cena do rolo que vira livro. Um único valor de progresso (0 a 1) define tudo;
// só há desenho quando algo muda, então a página parada não gasta bateria.
import * as THREE from "three";
import * as tex from "./textures";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const ease = (t: number) => 0.5 * t + 0.5 * smooth(t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Etapas do progresso
// As etapas se sobrepõem um pouco: assim o movimento nunca para no meio da rolagem.
const UNROLL = [0, 0.46], RELEASE = [0.43, 0.6], STACK = [0.46, 0.68], TURN = [0.58, 0.96];
const THICK = 0.02, CORE = 0.055, STACK_H = 0.13;

export type Rolo = ReturnType<typeof createRolo>;

export function createRolo(host: HTMLElement, data: tex.PageData, opts: { lite: boolean; onReady?: () => void }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  let dpr = Math.min(devicePixelRatio, opts.lite ? 1.5 : 2);
  renderer.setPixelRatio(dpr);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const el = renderer.domElement;
  host.append(el);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 40);
  camera.position.z = 8;
  const viewH = 2 * 8 * Math.tan((14 * Math.PI) / 180);

  scene.add(new THREE.HemisphereLight("#fff6e6", "#8a6a4c", 1.3));
  const key = new THREE.DirectionalLight("#fff0d9", 2.4);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(opts.lite ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 });
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 5;
  scene.add(key, key.target);

  const root = new THREE.Group();
  scene.add(root);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const bump = tex.fiberBump();
  const wood = new THREE.MeshStandardMaterial({ color: "#5b3019", roughness: 0.55 });

  let portrait = false;
  let built: ReturnType<typeof build> | null = null;
  let progress = 0, target = 0;
  let viewW = 1;
  const light = { x: 0, y: 0, tx: 0, ty: 0 };

  // ── Construção (refeita só quando a tela muda entre vertical e horizontal) ──
  function build() {
    const HX = portrait ? 1 : 1.6;            // meia largura da folha
    const HY = portrait ? 1.45 : 1;           // meia altura
    const A = portrait ? HY : HX;             // meia extensão no eixo em que ela se enrola
    const B = portrait ? HX : HY;
    const hinge = portrait ? -HX : 0;         // onde fica a lombada
    const leaf = HX - hinge;                  // largura de uma página
    const scale = opts.lite ? 0.75 : 1;
    const group = new THREE.Group();
    const trash: { dispose(): void }[] = [];
    const keep = <T extends { dispose(): void }>(x: T) => (trash.push(x), x);

    // Folha
    const sx = portrait ? 32 : 200, sy = portrait ? 130 : 6;
    const geo = keep(new THREE.PlaneGeometry(HX * 2, HY * 2, sx, sy));
    const flat = (geo.attributes.position.array as Float32Array).slice();
    const front = keep(tex.scrollFront(portrait, scale, aniso));
    const back = keep(tex.scrollBack(portrait, aniso));
    const mat = (map: THREE.Texture, side: THREE.Side) =>
      keep(new THREE.MeshStandardMaterial({ map, side, roughness: 0.88, bumpMap: bump, bumpScale: 1.4 }));
    bump.repeat.set(portrait ? 2 : 3.2, portrait ? 2.9 : 2);
    const sheetFront = new THREE.Mesh(geo, mat(front, THREE.FrontSide));
    const sheetBack = new THREE.Mesh(geo, mat(back, THREE.BackSide));
    sheetFront.castShadow = sheetFront.receiveShadow = sheetBack.receiveShadow = true;
    (sheetFront.material as THREE.Material).shadowSide = THREE.DoubleSide;
    group.add(sheetFront, sheetBack);

    // Verso da folha com o texto em português: ocupa só a metade que vira.
    let leafBack: THREE.Texture | null = null;
    if (!portrait) {
      leafBack = keep(tex.textPage(data, scale, aniso));
      leafBack.wrapS = THREE.RepeatWrapping;
      leafBack.repeat.x = -2;                 // visto por trás, precisa ser espelhado
      leafBack.offset.x = 2;
    }

    // Miolo: duas pilhas de folhas que crescem por baixo da folha do rolo
    const profile = (d: number) => {
      const t = clamp(d / leaf);
      return 0.075 * (1 - Math.exp(-d / 0.13)) - 0.045 * t * t;
    };
    const edges = keep(tex.pageEdges());
    const edgeMat = keep(new THREE.MeshStandardMaterial({ map: edges, roughness: 0.95 }));
    const blankMat = keep(new THREE.MeshStandardMaterial({ color: "#f5ecd9", roughness: 0.95 }));
    const pageMap = keep(portrait ? tex.mobilePage(data, scale, aniso) : tex.studyPage(data, scale, aniso));
    const pageMat = keep(new THREE.MeshStandardMaterial({ map: pageMap, roughness: 0.92 }));
    const blocks = [1, -1].map((side) => {
      const N = 40, h = HY * 0.985, w = leaf * 0.985;
      const pos: number[] = [], uv: number[] = [], idx: number[] = [];
      const g = keep(new THREE.BufferGeometry());
      const quadStrip = (pts: [number, number, number, number, number][], flip: boolean, group: number) => {
        const base = pos.length / 3, start = idx.length;
        for (const [x, y, z, u, v] of pts) { pos.push(x, y, z); uv.push(u, v); }
        for (let i = 0; i < pts.length - 2; i += 2) {
          const [a, b, c, d] = [base + i, base + i + 1, base + i + 2, base + i + 3];
          idx.push(...(flip ? [a, c, b, b, c, d] : [a, b, c, b, d, c]));
        }
        g.addGroup(start, idx.length - start, group);
      };
      const top: [number, number, number, number, number][] = [];
      const near: typeof top = [], far: typeof top = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, d = t * w, x = hinge + side * d, z = profile(d);
        const u = side > 0 ? t : 1 - t;
        top.push([x, h, z, u, 1], [x, -h, z, u, 0]);
        near.push([x, -h, z, t * 4, 1], [x, -h, -STACK_H, t * 4, 0]);
        far.push([x, h, z, t * 4, 1], [x, h, -STACK_H, t * 4, 0]);
      }
      quadStrip(top, side < 0, 0);
      quadStrip(near, side < 0, 1);
      quadStrip(far, side > 0, 1);
      const X = hinge + side * w, Z = profile(w);
      quadStrip([[X, -h, Z, 0, 1], [X, -h, -STACK_H, 0, 0], [X, h, Z, 6, 1], [X, h, -STACK_H, 6, 0]], side < 0, 1);
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, [side > 0 ? pageMat : blankMat, edgeMat]);
      m.castShadow = m.receiveShadow = true;
      group.add(m);
      return m;
    });
    const cover = new THREE.Mesh(
      keep(new THREE.BoxGeometry(leaf * 2 + 0.09, HY * 2 + 0.09, 0.035)),
      keep(new THREE.MeshStandardMaterial({ color: "#6e2a17", roughness: 0.7 })),
    );
    cover.position.x = hinge;
    cover.castShadow = cover.receiveShadow = true;
    group.add(cover);

    // Varas de madeira
    const rodGeo = keep(new THREE.CylinderGeometry(0.042, 0.042, B * 2 + 0.34, 20));
    const discGeo = keep(new THREE.CylinderGeometry(0.15, 0.15, 0.035, 36));
    const knobGeo = keep(new THREE.SphereGeometry(0.062, 20, 14));
    const rods = [-1, 1].map(() => {
      const r = new THREE.Group();
      const add = (geometry: THREE.BufferGeometry, y: number) => {
        const m = new THREE.Mesh(geometry, wood);
        m.position.y = y; m.castShadow = m.receiveShadow = true;
        r.add(m);
      };
      add(rodGeo, 0);
      for (const s of [-1, 1]) { add(discGeo, s * (B + 0.045)); add(knobGeo, s * (B + 0.19)); }
      if (portrait) r.rotation.z = Math.PI / 2;
      group.add(r);
      return r;
    });

    // Sombra no fundo
    const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(30, 30)), keep(new THREE.ShadowMaterial({ color: "#3a2210", opacity: 0.27 })));
    floor.receiveShadow = true;
    group.add(floor);
    root.add(group);

    // A folha é curva em um eixo só. Basta calcular o perfil desse eixo e repeti-lo nos vértices,
    // normais inclusive; é bem mais leve que recalcular a malha inteira a cada quadro.
    const cols = sx + 1, rows = sy + 1;
    const pos = geo.attributes.position as THREE.BufferAttribute, nor = geo.attributes.normal as THREE.BufferAttribute;
    pos.setUsage(THREE.DynamicDrawUsage); nor.setUsage(THREE.DynamicDrawUsage);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12);
    const line = (n: number) => ({ p: new Float32Array(n), z: new Float32Array(n), np: new Float32Array(n), nz: new Float32Array(n) });
    const X = line(cols), Y = line(rows);
    const xs0 = Float32Array.from({ length: cols }, (_, c) => flat[c * 3]);
    const ys0 = Float32Array.from({ length: rows }, (_, q) => flat[q * cols * 3 + 1]);
    function normals(l: ReturnType<typeof line>, dir: number) {
      const n = l.p.length;
      for (let i = 0; i < n; i++) {
        const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
        const dp = (l.p[b] - l.p[a]) * dir, dz = (l.z[b] - l.z[a]) * dir, len = Math.hypot(dp, dz) || 1;
        l.np[i] = -dz / len; l.nz[i] = dp / len;
      }
    }

    let backIsPage = false;
    function pose(p: number) {
      const s = mix(portrait ? 0.3 : 0.2, A, ease(range(p, UNROLL[0], UNROLL[1])));
      const release = range(p, RELEASE[0], RELEASE[1]);
      const stack = smooth(range(p, STACK[0], STACK[1]));
      const turn = range(p, TURN[0], TURN[1]);
      const R = Math.sqrt(CORE * CORE + (THICK * (A - s)) / Math.PI);
      const wave = 0.02 * (1 - stack);
      // Ondulação sempre para cima, para a folha nunca atravessar o miolo
      const ripple = (a: number) => wave * (1 + Math.sin(a * 4.2 + 0.6)) * Math.sin((clamp((s - Math.abs(a)) / 0.4) * Math.PI) / 2);

      const flatOut = s >= A - 1e-4;
      const [src, bend] = portrait ? [ys0, Y] : [xs0, X];
      for (let i = 0; i < src.length; i++) {
        const a = src[i], over = Math.abs(a) - s;
        bend.p[i] = a; bend.z[i] = ripple(a);
        if (over > 0) {
          // Espiral: quanto mais folha enrolada, mais grosso o rolo
          const phi = ((R - Math.sqrt(Math.max(0, R * R - (THICK * over) / Math.PI))) * 2 * Math.PI) / THICK;
          const rad = R - (THICK * phi) / (2 * Math.PI);
          bend.p[i] = Math.sign(a) * (s + rad * Math.sin(phi));
          bend.z[i] = R - rad * Math.cos(phi);
        }
      }
      if (portrait) { X.p.set(xs0); X.z.fill(0); }
      if (flatOut) {
        // Folha que vira: a borda livre vai na frente e puxa o resto
        const lead = 0.55, step = (HX * 2) / sx;
        let px = hinge, pz = 0;
        for (let c = 0; c < cols; c++) {
          const x = xs0[c], d = x - hinge;
          const base = profile(Math.abs(d)) * stack + (portrait ? 0 : ripple(x)) + 0.006 * stack;
          if (d <= 0) { X.p[c] = px = x; X.z[c] = base; continue; }
          const psi = Math.PI * smooth(clamp(turn * (1 + lead) - lead * (1 - d / leaf)));
          px += Math.cos(psi) * step;
          pz += Math.sin(psi) * step;
          X.p[c] = px;
          X.z[c] = Math.max(0, pz) + base + 0.01 * turn;
        }
      }
      normals(X, 1);
      if (portrait) normals(Y, -1);
      const arr = pos.array as Float32Array, na = nor.array as Float32Array;
      for (let q = 0, i = 0; q < rows; q++) {
        const y = portrait ? Y.p[q] : ys0[q], z = portrait ? Y.z[q] : 0, ny = portrait ? Y.np[q] : 0, nz = portrait ? Y.nz[q] : 1;
        for (let c = 0; c < cols; c++, i += 3) {
          arr[i] = X.p[c]; arr[i + 1] = y; arr[i + 2] = X.z[c] + z;
          na[i] = X.np[c] * nz; na[i + 1] = ny; na[i + 2] = X.nz[c] * nz;
        }
      }
      pos.needsUpdate = nor.needsUpdate = true;

      // O verso só recebe o texto quando a folha já está aberta e ele não aparece
      const wantPage = !!leafBack && flatOut;
      if (wantPage !== backIsPage) {
        const m = sheetBack.material as THREE.MeshStandardMaterial;
        m.map = wantPage ? leafBack : back;
        backIsPage = wantPage;
      }

      const out = release * release * 3.2;
      rods.forEach((r, i) => {
        const sign = i ? 1 : -1, at = sign * (s + out);
        r.position.set(portrait ? 0 : at, portrait ? at : 0, R + release * 0.25);
        const spin = (-sign * s) / 0.12;
        if (portrait) r.rotation.x = spin; else r.rotation.y = spin;
        r.visible = release < 1;
      });

      const show = stack > 0.001;
      blocks.forEach((b) => { b.visible = show; b.scale.z = Math.max(0.001, stack); });
      cover.visible = show;
      // No celular o lado esquerdo sai de trás da folha, em vez de surgir pronto
      const slide = portrait ? smooth(clamp(stack / 0.85)) : 1;
      blocks[1].scale.x = Math.max(0.001, slide);
      blocks[1].position.x = hinge * (1 - slide);
      cover.position.x = hinge + (leaf / 2) * (1 - slide);
      cover.scale.set(mix(0.93, 1, stack) * (0.5 + 0.5 * slide), mix(0.93, 1, stack), Math.max(0.01, stack));
      cover.position.z = -STACK_H * stack - 0.0175 * stack - 0.002;
      floor.position.z = mix(-0.16, -STACK_H - 0.05, stack);

      // Enquadramento: cada formato de tela tem o seu
      const open = smooth(range(p, 0, 0.36)), book = smooth(range(p, STACK[0], 1));
      const fit = portrait
        ? Math.min((viewW * 0.84) / 2, (viewH * 0.6) / 2.9)
        : Math.min((viewW * 0.84) / 3.2, (viewH * 0.7) / 2);
      const start = portrait ? Math.min((viewW * 0.72) / 2, (viewH * 0.3) / 0.9) : Math.min((viewW * 0.3) / 0.9, (viewH * 0.66) / 2);
      group.scale.setScalar(mix(start, fit, open));
      group.position.set(
        mix(portrait ? 0 : viewW * 0.27, portrait ? viewW * 0.012 * book : 0, open),
        mix(portrait ? -viewH * 0.2 : 0, viewH * (portrait ? 0.075 : 0.07), open),
        0,
      );
      group.rotation.set(
        mix(mix(-0.12, -0.2, open), portrait ? -0.16 : -0.36, book),
        mix(portrait ? 0 : -0.32, 0, open),
        mix(portrait ? -0.09 : -0.13, 0, open),
      );
    }
    /** Envia texturas e programas à placa de vídeo antes da primeira rolagem. */
    function warm() {
      trash.forEach((t) => { if (t instanceof THREE.Texture) renderer.initTexture(t); });
      for (const q of [0.52, 0.8]) { pose(q); renderer.render(scene, camera); }
    }
    return { pose, warm, dispose() { root.remove(group); trash.forEach((t) => t.dispose()); } };
  }

  // ── Laço de desenho sob demanda ──
  let frame = 0, visible = true, last = 0, moving = 0, spent = 0, lower = false;
  function draw(now: number) {
    frame = 0;
    if (!built || !visible) return;
    // Aparelho lento: a resolução só baixa entre um movimento e outro, nunca no meio dele
    if (lower) { lower = false; renderer.setPixelRatio((dpr = Math.max(1, dpr - 0.25))); }
    const dt = now - last;
    last = now;
    const step = dt > 0 && dt < 100 ? dt : 16.7;
    if (dt < 100) { moving++; spent += dt; }
    // Suavização pelo tempo, igual em telas de 30, 60 ou 120 quadros
    const k = 1 - Math.exp(-step / 95), kl = 1 - Math.exp(-step / 180);
    progress += (target - progress) * k;
    if (Math.abs(target - progress) < 0.0003) progress = target;
    light.x += (light.tx - light.x) * kl;
    light.y += (light.ty - light.y) * kl;
    key.position.set(-2.2 + light.x * 4.2, 3 + light.y * 3, 5.2);
    built.pose(progress);
    renderer.render(scene, camera);
    if (progress !== target || Math.abs(light.tx - light.x) + Math.abs(light.ty - light.y) > 0.004) return request();
    if (moving > 25) {
      if (spent / moving > 21 && dpr > 1) { lower = true; request(); }
      moving = spent = 0;
    }
  }
  const request = () => { if (!frame && visible) frame = requestAnimationFrame(draw); };

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    viewW = viewH * camera.aspect;
    const next = camera.aspect < 0.95;
    if (!built || next !== portrait) { portrait = next; built?.dispose(); built = build(); built.warm(); }
    request();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); host.classList.remove("live"); });
  el.addEventListener("webglcontextrestored", () => { host.classList.add("live"); request(); });
  requestAnimationFrame(() => requestAnimationFrame(() => opts.onReady?.()));

  return {
    canvas: el,
    setProgress(p: number) { target = p; request(); },
    /** Posição da luz, de -1 a 1 em cada eixo. */
    setLight(x: number, y: number) { light.tx = Math.max(-1, Math.min(1, x)); light.ty = Math.max(-1, Math.min(1, y)); request(); },
    setVisible(v: boolean) { visible = v; if (v) { last = 0; request(); } },
    /** Só a conta da geometria, para medir desempenho. */
    pose(p: number) { built?.pose(p); },
    /** Usado para gerar as imagens estáticas do hero. */
    snapshot(p: number) { progress = target = p; light.x = light.tx; light.y = light.ty; built?.pose(p); renderer.render(scene, camera); return el.toDataURL("image/png"); },
  };
}
