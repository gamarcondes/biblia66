// Cena do rolo que vira livro. Um único valor de progresso (0 a 1) define tudo;
// só há desenho quando algo muda, então a página parada não gasta bateria.
import * as THREE from "three";
import * as tex from "./textures";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Etapas do progresso
const UNROLL = [0.03, 0.42], RELEASE = [0.4, 0.52], STACK = [0.5, 0.68], TURN = [0.62, 0.95];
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

  scene.add(new THREE.HemisphereLight("#fff4de", "#33476b", 1.25));
  const key = new THREE.DirectionalLight("#ffe9c4", 2.5);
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
    const sx = portrait ? 40 : 240, sy = portrait ? 180 : 14;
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
    const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(30, 30)), keep(new THREE.ShadowMaterial({ color: "#04101f", opacity: 0.42 })));
    floor.receiveShadow = true;
    group.add(floor);
    root.add(group);

    let backIsPage = false;
    function pose(p: number) {
      const s = mix(portrait ? 0.3 : 0.2, A, smooth(range(p, UNROLL[0], UNROLL[1])));
      const release = range(p, RELEASE[0], RELEASE[1]);
      const stack = smooth(range(p, STACK[0], STACK[1]));
      const turn = range(p, TURN[0], TURN[1]);
      const R = Math.sqrt(CORE * CORE + (THICK * (A - s)) / Math.PI);
      const arr = geo.attributes.position.array as Float32Array;
      const wave = 0.02 * (1 - stack);
      // Ondulação sempre para cima, para a folha nunca atravessar o miolo
      const ripple = (a: number) => wave * (1 + Math.sin(a * 4.2 + 0.6)) * Math.sin((clamp((s - Math.abs(a)) / 0.4) * Math.PI) / 2);

      if (s < A - 1e-4) {
        for (let i = 0; i < flat.length; i += 3) {
          const x = flat[i], y = flat[i + 1];
          const a = portrait ? y : x;
          const over = Math.abs(a) - s;
          let na = a, z = ripple(a);
          if (over > 0) {
            // Espiral: quanto mais folha enrolada, mais grosso o rolo
            const phi = ((R - Math.sqrt(Math.max(0, R * R - (THICK * over) / Math.PI))) * 2 * Math.PI) / THICK;
            const r = R - (THICK * phi) / (2 * Math.PI);
            na = Math.sign(a) * (s + r * Math.sin(phi));
            z = R - r * Math.cos(phi);
          }
          arr[i] = portrait ? x : na;
          arr[i + 1] = portrait ? na : y;
          arr[i + 2] = z;
        }
      } else {
        // Folha que vira: a borda livre vai na frente e puxa o resto
        const cols = sx + 1, lead = 0.55;
        let px = hinge, pz = 0;
        const xs = new Float32Array(cols), zs = new Float32Array(cols);
        for (let c = 0; c < cols; c++) {
          const x = flat[c * 3], d = x - hinge;
          const base = profile(Math.abs(d)) * stack + (portrait ? 0 : ripple(x));
          if (d <= 0) { xs[c] = x; zs[c] = base + 0.006; px = x; continue; }
          const psi = Math.PI * smooth(clamp(turn * (1 + lead) - lead * (1 - d / leaf)));
          const step = (HX * 2) / sx;
          px += Math.cos(psi) * step;
          pz += Math.sin(psi) * step;
          xs[c] = px;
          zs[c] = Math.max(0, pz) + base + 0.006 + 0.01 * turn;
        }
        for (let i = 0, v = 0; i < flat.length; i += 3, v++) {
          const c = v % cols;
          arr[i] = xs[c]; arr[i + 1] = flat[i + 1];
          arr[i + 2] = zs[c] + (portrait ? ripple(flat[i + 1]) : 0);
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.computeVertexNormals();
      geo.computeBoundingSphere();

      // O verso só recebe o texto quando a folha já está aberta e ele não aparece
      const wantPage = !!leafBack && p > RELEASE[1];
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
      cover.scale.set(mix(0.93, 1, stack), mix(0.93, 1, stack), Math.max(0.01, stack));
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
    return { pose, dispose() { root.remove(group); trash.forEach((t) => t.dispose()); } };
  }

  // ── Laço de desenho sob demanda ──
  let frame = 0, visible = true, last = 0, slow = 0, drawn = 0;
  function draw(now: number) {
    frame = 0;
    if (!built || !visible) return;
    light.x += (light.tx - light.x) * 0.09;
    light.y += (light.ty - light.y) * 0.09;
    key.position.set(-2.2 + light.x * 4.2, 3 + light.y * 3, 5.2);
    progress += (target - progress) * 0.16;           // suaviza os degraus da roda do mouse
    if (Math.abs(target - progress) < 0.0004) progress = target;
    built.pose(progress);
    renderer.render(scene, camera);
    drawn++;
    // Aparelho lento: reduz a resolução e, se preciso, a sombra
    const dt = now - last;
    last = now;
    if (dt < 200 && drawn > 10) {
      slow = dt > 30 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 12) {
        slow = 0;
        if (dpr > 1) renderer.setPixelRatio((dpr = Math.max(1, dpr - 0.5)));
        else if (key.shadow.mapSize.x > 512) { key.shadow.mapSize.setScalar(512); key.shadow.map?.dispose(); key.shadow.map = null; }
      }
    }
    if (Math.abs(light.tx - light.x) + Math.abs(light.ty - light.y) > 0.004 || progress !== target) request();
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
    if (!built || next !== portrait) { portrait = next; built?.dispose(); built = build(); }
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
    /** Usado para gerar as imagens estáticas do hero. */
    snapshot(p: number) { progress = target = p; light.x = light.tx; light.y = light.ty; built?.pose(p); renderer.render(scene, camera); return el.toDataURL("image/png"); },
  };
}
