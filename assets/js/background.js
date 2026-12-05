/* Fondo animado en WebGL. Cada proyecto define un patrón (mode) y tres colores
   (base, principal y luz). Al cambiar de proyecto, un barrido diagonal mezcla
   gradualmente el patrón anterior con el nuevo. */

window.Background = (() => {
  const canvas = document.getElementById("fx");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });

  const VERTEX = `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

  const FRAGMENT = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif

    uniform vec2 uRes;
    uniform vec2 uMouse;
    uniform float uTime, uModeA, uModeB, uMix;
    uniform vec3 uA1, uA2, uA3, uB1, uB2, uB3;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float v = 0.0, a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = p * 2.03 + vec2(11.7, 5.3);
        a *= 0.5;
      }
      return v;
    }

    /* Partículas que suben: brasas y luciérnagas */
    float sparks(vec2 p, float t, float scale, float speed) {
      vec2 g = p * scale;
      g.y -= t * speed;
      g.x += sin(g.y * 0.7 + t * 0.6) * 0.35;
      vec2 id = floor(g), f = fract(g) - 0.5;
      vec2 off = vec2(hash(id), hash(id + 7.1)) - 0.5;
      float d = length(f - off * 0.5);
      float flick = 0.6 + 0.4 * sin(t * 3.0 + hash(id) * 30.0);
      return step(0.78, hash(id + 3.7)) * smoothstep(0.3, 0.0, d) * (0.03 / (d + 0.03)) * flick;
    }

    /* 0: llamas de sombra */
    vec3 shadows(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec2 q = vec2(fbm(p * 2.0 + t * 0.09), fbm(p * 2.0 + vec2(5.2, 1.3) - t * 0.07));
      float n = fbm(p * 2.1 + q * 2.4 + vec2(0.0, -t * 0.12));
      vec3 col = mix(a, b, smoothstep(0.3, 0.75, n));
      col += c * pow(smoothstep(0.42, 0.82, n * q.x * 1.7), 2.0) * 0.8;
      col += c * smoothstep(0.012, 0.0, abs(n - 0.52)) * 0.25;
      return col;
    }

    /* 1: reflectores de arena */
    vec3 arena(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec3 col = a;
      for (int i = 0; i < 5; i++) {
        float k = float(i);
        vec2 o = vec2(-1.0 + k * 0.5, 0.68);
        float swing = sin(t * (0.28 + k * 0.05) + k * 1.9) * 0.55;
        vec2 d = p - o;
        float ang = atan(d.x, -d.y) - swing;
        float beam = smoothstep(0.17, 0.0, abs(ang)) * smoothstep(1.55, 0.1, length(d));
        col += mix(b, c, mod(k, 2.0)) * beam * 0.42;
        col += c * 0.006 / (length(d) + 0.03);
      }
      float dust = fbm(p * 5.0 + vec2(t * 0.1, -t * 0.05));
      col *= 0.75 + dust * 0.5;
      col += b * smoothstep(-0.1, -0.6, p.y) * 0.25;
      col += c * (sparks(p, t, 11.0, 0.12) * 0.35);
      return col;
    }

    /* 2: panal industrial con pulsos */
    vec3 hexes(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec2 uv = p * 9.0 + vec2(t * 0.12, t * 0.05);
      vec2 r = vec2(1.0, 1.732), h = r * 0.5;
      vec2 u = mod(uv, r) - h, v = mod(uv - h, r) - h;
      vec2 g = dot(u, u) < dot(v, v) ? u : v;
      vec2 id = floor((uv - g) * 2.0 + 0.5);
      vec2 ag = abs(g);
      float edge = 0.5 - max(dot(ag, normalize(r)), ag.x);
      float line = smoothstep(0.05, 0.0, edge);
      float wave = smoothstep(0.35, 1.0, sin(length(p - vec2(0.45, -0.1)) * 9.0 - t * 1.6));
      float pick = step(0.84, hash(id));
      float pulse = max(sin(t * 0.9 + hash(id + 2.0) * 6.283), 0.0);
      vec3 col = a + b * line * (0.2 + 0.6 * wave);
      col += c * line * wave * 0.25;
      col += c * pick * pulse * smoothstep(0.0, 0.12, edge) * 0.3;
      col += b * (1.0 - smoothstep(0.0, 1.1, length(p - vec2(0.45, -0.1)))) * 0.22;
      return col;
    }

    /* 3: explosión de cómic con trama de puntos */
    vec3 comic(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec2 d = p - vec2(0.38, 0.02);
      float r = length(d), ang = atan(d.y, d.x);
      float rays = smoothstep(-0.15, 0.15, sin(ang * 14.0 + t * 0.45));
      vec3 col = mix(a, b * 0.65, rays * smoothstep(1.5, 0.05, r));
      mat2 m = mat2(0.921, 0.389, -0.389, 0.921);
      vec2 g = m * p * 46.0;
      float size = 0.46 * smoothstep(-0.3, 1.0, sin(p.x * 2.4 + p.y * 3.1 - t * 0.8));
      float dots = smoothstep(size, size - 0.14, length(fract(g) - 0.5));
      col = mix(col, c, dots * 0.38);
      col += c * smoothstep(0.02, 0.0, abs(fract(r * 1.6 - t * 0.22) - 0.5) - 0.01) * smoothstep(1.2, 0.2, r) * 0.22;
      return col;
    }

    /* 4: carretera nocturna con lluvia */
    vec3 road(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      float horizon = 0.04;
      vec3 col = mix(b * 0.55, a, smoothstep(horizon, 0.55, p.y));
      if (p.y < horizon) {
        float z = 0.35 / (horizon - p.y + 0.012);
        float x = p.x * z;
        float fade = smoothstep(14.0, 1.0, z);
        float edge = smoothstep(0.05, 0.0, abs(abs(x) - 1.35));
        float dash = smoothstep(0.045, 0.0, abs(x)) * step(0.5, fract(z * 0.8 + t * 1.7));
        float lane = smoothstep(0.02, 0.0, abs(abs(x) - 0.68)) * step(0.6, fract(z * 0.8 + t * 1.7));
        col = a * 0.8 + b * 0.18 * noise(vec2(x * 3.0, z * 2.0 + t * 4.0));
        col += (c * edge + vec3(0.85) * (dash + lane * 0.5)) * fade * 0.75;
      }
      for (int i = 0; i < 4; i++) {
        float k = float(i);
        float life = fract(t * 0.13 + k * 0.25);
        float side = mod(k, 2.0) * 2.0 - 1.0;
        vec2 lp = vec2(side * (0.03 + life * life * 1.1), horizon - life * life * 0.22);
        col += mix(c, vec3(1.0, 0.75, 0.4), step(0.0, side)) * (0.0004 + life * 0.004) / (length((p - lp) * vec2(1.0, 2.2)) + 0.008) * smoothstep(1.0, 0.7, life);
      }
      float cx = floor((p.x + p.y * 0.18) * 110.0);
      float drop = fract(p.y * 1.3 + t * (1.5 + hash(vec2(cx, 1.0))) + hash(vec2(cx, 2.0)) * 9.0);
      col += vec3(0.6, 0.75, 0.9) * step(0.93, hash(vec2(cx, 3.0))) * smoothstep(0.82, 1.0, drop) * 0.22;
      return col;
    }

    /* 5: brasas doradas */
    vec3 embers(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      float smoke = fbm(vec2(p.x * 2.2, p.y * 1.6 - t * 0.18) + fbm(p * 3.0 + t * 0.05));
      vec3 col = mix(a, b, smoothstep(0.25, -0.65, p.y + (smoke - 0.5) * 0.9));
      col += b * smoothstep(0.55, 0.85, smoke) * 0.3;
      col += c * (sparks(p, t, 7.0, 0.55) + sparks(p + 3.1, t, 13.0, 0.85) * 0.8 + sparks(p + 7.7, t, 22.0, 1.2) * 0.5);
      return col;
    }

    /* 6: rejilla de realidad virtual */
    vec3 grid(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      float y = abs(p.y - 0.02) + 0.015;
      float z = 0.3 / y;
      vec2 g = vec2(p.x * z * 4.0 + sin(t * 0.15) * 0.8, z * 4.0 + t * 1.1);
      vec2 f = abs(fract(g) - 0.5);
      float w = 0.012 * z + 0.012;
      float line = max(smoothstep(0.5 - w, 0.5, f.x), smoothstep(0.5 - w, 0.5, f.y));
      float fade = smoothstep(0.03, 0.3, y);
      vec3 col = a + b * line * fade * 0.75;
      col += c * exp(-y * 13.0) * 0.45;
      float block = step(0.965, hash(floor(g))) * (0.5 + 0.5 * sin(t * 1.4 + hash(floor(g) + 5.0) * 20.0));
      col += c * block * fade * 0.4;
      return col;
    }

    /* 7: células flotando */
    vec3 cells(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec2 w = p + 0.06 * vec2(fbm(p * 4.0 + t * 0.2), fbm(p * 4.0 - t * 0.17));
      float field = 0.0, core = 0.0;
      for (int i = 0; i < 7; i++) {
        float k = float(i);
        vec2 o = vec2(sin(t * (0.07 + k * 0.013) + k * 2.4) * 0.85, cos(t * (0.09 + k * 0.011) + k * 1.3) * 0.42);
        float d = dot(w - o, w - o);
        field += (0.008 + 0.0022 * k) / (d + 0.002);
        core += 0.0006 / (d + 0.0012);
      }
      vec3 col = mix(a, b, smoothstep(0.25, 1.3, field));
      col += c * smoothstep(0.12, 0.0, abs(field - 0.95)) * 0.4;
      col += c * core * 0.3;
      col += b * smoothstep(0.6, 0.9, fbm(w * 7.0 + t * 0.05)) * 0.25;
      return col;
    }

    /* 8: ciudad de píxeles */
    vec3 pixels(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec2 q = floor(p * 64.0) / 64.0;
      vec3 col = mix(b * 0.75, a, smoothstep(-0.2, 0.5, q.y));
      col += c * step(0.992, hash(q * 31.0)) * step(0.1, q.y) * (0.5 + 0.5 * sin(t * 2.0 + hash(q) * 40.0)) * 0.6;
      for (int i = 0; i < 2; i++) {
        float k = float(i);
        float x = q.x + t * (0.018 + k * 0.035) + k * 3.7;
        float id = floor(x * (7.0 - k * 2.0));
        float top = -0.06 - k * 0.17 + hash(vec2(id, k)) * (0.3 - k * 0.1);
        if (q.y < top) {
          col = mix(a, b, 0.5 - k * 0.34);
          vec2 win = floor(vec2(x, q.y) * 32.0);
          float lit = step(0.8, hash(win + id)) * step(0.5, mod(win.x, 2.0)) * step(0.5, mod(win.y, 2.0));
          col += c * lit * (0.35 + 0.25 * sin(t * 0.8 + hash(win) * 30.0));
        }
      }
      col += c * step(fract(p.y * 90.0 - t * 0.4), 0.12) * 0.025;
      return col;
    }

    /* 9: aurora y luciérnagas */
    vec3 aurora(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      vec3 col = mix(a, b * 0.3, smoothstep(0.5, -0.5, p.y));
      for (int i = 0; i < 3; i++) {
        float k = float(i);
        float y = 0.28 - k * 0.15 + 0.1 * sin(p.x * (1.7 + k) + t * (0.2 + k * 0.07)) + 0.22 * (fbm(vec2(p.x * 1.8 + k * 4.0, t * 0.11)) - 0.5);
        float band = exp(-abs(p.y - y) * (9.0 + k * 4.0));
        float curtain = 0.6 + 0.4 * noise(vec2(p.x * 22.0 + k, t * 0.5));
        col += mix(b, c, k * 0.35) * band * curtain * (0.55 - k * 0.12);
      }
      col += c * (sparks(p, t, 6.0, 0.12) + sparks(p + 4.2, t, 11.0, 0.2) * 0.7);
      return col;
    }

    /* 10: maizal bajo la tormenta, con niebla, lluvia, truenos ocasionales y latidos */
    vec3 dead(vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      float h = 0.02;
      vec3 col = mix(b * 0.5, a, smoothstep(h, 0.7, p.y));
      /* Nubes de tormenta que avanzan despacio */
      col += c * 0.13 * smoothstep(0.42, 0.85, fbm(vec2(p.x * 1.1 + t * 0.02, p.y * 2.4 - t * 0.012))) * smoothstep(h, 0.5, p.y);
      /* Luna velada por la bruma */
      vec2 sp = (p - vec2(0.36, h + 0.14)) * vec2(1.0, 1.15);
      float sl = length(sp);
      col += c * (0.04 / (sl + 0.07) + (1.0 - smoothstep(0.05, 0.09, sl)) * 0.22 * (0.92 + 0.08 * sin(t * 0.6)));
      col += c * exp(-abs(p.y - h) * 4.0) * (0.2 + 0.04 * sin(t * 0.8));
      if (p.y < h) col = mix(a * 0.35, b * 0.5, exp(-(h - p.y) * 5.0));
      /* Truenos: cada 9 s se sortea si cae uno (posición y momento al azar), con doble destello */
      float cyc = floor(t / 9.0);
      float e = t - cyc * 9.0 - (1.5 + hash(vec2(cyc, 7.0)) * 5.0);
      float e2 = e - 0.22;
      float flash = clamp(exp(-max(e, 0.0) * 7.0) * step(0.0, e) + 0.7 * exp(-max(e2, 0.0) * 9.0) * step(0.0, e2), 0.0, 1.0)
                  * step(0.35, hash(vec2(cyc, 3.0)));
      if (flash > 0.01 && p.y > h) {
        col += c * flash * 0.4 * (0.35 + 0.65 * smoothstep(h, 0.55, p.y));
        float bx = (hash(vec2(cyc, 5.0)) - 0.5) * 1.3 + (fbm(vec2(p.y * 5.0, cyc * 3.1)) - 0.5) * 0.45 + (p.y - h) * (hash(vec2(cyc, 9.0)) - 0.5) * 0.5;
        float d = abs(p.x - bx);
        float yb = h + 0.12 + hash(vec2(cyc, 11.0)) * 0.25;
        float bx2 = bx + (yb - p.y) * (step(0.5, hash(vec2(cyc, 13.0))) * 1.6 - 0.8) + (fbm(vec2(p.y * 9.0, cyc * 1.7 + 4.0)) - 0.5) * 0.1;
        float d2 = abs(p.x - bx2);
        float strike = smoothstep(0.007, 0.0, d) + 0.007 / (d + 0.02)
                     + step(p.y, yb) * (smoothstep(0.005, 0.0, d2) * 0.6 + 0.01 / (d2 + 0.03));
        col += mix(c, vec3(1.0), 0.65) * strike * flash * 0.9;
      }
      /* Bancos de niebla en tres capas que se desplazan distinto */
      for (int i = 0; i < 3; i++) {
        float k = float(i);
        float n = fbm(vec2(p.x * (1.3 + k * 0.5) + t * (0.03 + k * 0.025), p.y * (2.2 + k * 0.8) + k * 7.0 - t * 0.02));
        float band = exp(-abs(p.y - (h - 0.04 - k * 0.1)) * (3.2 - k * 0.6));
        col = mix(col, b * 0.9 + c * 0.07, smoothstep(0.36, 0.8, n) * band * (0.55 + k * 0.1));
      }
      /* Maizal: dos capas de silueta irregular que el viento mece */
      float xf = p.x + sin(t * 0.7 + p.x * 2.5) * 0.012;
      float far = -0.25 + 0.1 * fbm(vec2(xf * 2.4 + 9.0, 1.7)) + 0.04 * noise(vec2(xf * 85.0, t * 0.12));
      col = mix(col, mix(b * 0.45, a, 0.35), 1.0 - smoothstep(far - 0.004, far + 0.004, p.y));
      float xn = p.x * 1.35 + sin(t * 0.9 + p.x * 3.1 + 1.0) * 0.02 + 3.0;
      float near = -0.3 + 0.12 * fbm(vec2(xn * 2.0, 4.1)) + 0.06 * noise(vec2(xn * 60.0, t * 0.15 + 5.0));
      col = mix(col, a * 0.08, 1.0 - smoothstep(near - 0.005, near + 0.005, p.y));
      /* Lluvia inclinada en dos capas: la cercana es más gruesa y rápida */
      for (int i = 0; i < 2; i++) {
        float k = float(i);
        float rx = (p.x + p.y * 0.3) * (80.0 - k * 38.0);
        float cx = floor(rx);
        float spd = 1.5 + k * 1.1 + hash(vec2(cx, 1.0 + k)) * 0.9;
        float drop = fract(p.y * (1.3 - k * 0.3) + t * spd + hash(vec2(cx, 2.0 + k)) * 9.0);
        float line = smoothstep(0.16 + k * 0.1, 0.0, abs(fract(rx) - 0.5)) * step(0.9 - k * 0.04, hash(vec2(cx, 3.0 + k)));
        float tail = step(0.78, drop) * (1.0 - (drop - 0.78) / 0.22);
        col += mix(c, vec3(0.8, 0.9, 0.95), 0.4) * line * tail * (0.28 + k * 0.14);
      }
      /* Latido lento en los bordes */
      float beat = pow(max(sin(t * 2.4), 0.0), 8.0);
      col += c * beat * smoothstep(0.45, 1.15, length(p * vec2(0.8, 1.0))) * 0.1;
      return col;
    }

    vec3 scene(float m, vec2 p, float t, vec3 a, vec3 b, vec3 c) {
      if (m < 0.5) return shadows(p, t, a, b, c);
      if (m < 1.5) return arena(p, t, a, b, c);
      if (m < 2.5) return hexes(p, t, a, b, c);
      if (m < 3.5) return comic(p, t, a, b, c);
      if (m < 4.5) return road(p, t, a, b, c);
      if (m < 5.5) return embers(p, t, a, b, c);
      if (m < 6.5) return grid(p, t, a, b, c);
      if (m < 7.5) return cells(p, t, a, b, c);
      if (m < 8.5) return pixels(p, t, a, b, c);
      if (m < 9.5) return aurora(p, t, a, b, c);
      return dead(p, t, a, b, c);
    }

    void main() {
      vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
      vec2 mouse = (uMouse * uRes - 0.5 * uRes) / uRes.y;
      /* Paralaje suave con el puntero */
      vec2 q = p - mouse * 0.025;

      vec3 col = scene(uModeB, q, uTime, uB1, uB2, uB3);
      vec3 light = uB3;
      if (uMix < 1.0) {
        vec2 uv = gl_FragCoord.xy / uRes;
        float diag = uv.x * 0.65 + uv.y * 0.35 + (noise(uv * 7.0) - 0.5) * 0.18;
        float front = mix(-0.4, 1.4, uMix);
        float m = 1.0 - smoothstep(front - 0.28, front + 0.28, diag);
        vec3 old = scene(uModeA, q, uTime, uA1, uA2, uA3);
        col = mix(old, col, m);
        col += uB3 * m * (1.0 - m) * 0.32;
        light = mix(uA3, uB3, m);
      }

      /* Luces ambientales en movimiento y luz del puntero */
      vec2 l1 = vec2(sin(uTime * 0.21) * 0.75, cos(uTime * 0.17) * 0.35);
      vec2 l2 = vec2(cos(uTime * 0.13 + 2.0) * 0.85, sin(uTime * 0.19 + 1.0) * 0.4);
      col += light * (exp(-length(p - l1) * 3.6) * 0.1 + exp(-length(p - l2) * 4.2) * 0.08);
      col += light * exp(-length(p - mouse) * 5.5) * 0.17;

      float vignette = 1.0 - 0.38 * smoothstep(0.35, 1.25, length(p * vec2(0.75, 1.0)));
      col *= vignette * 0.86;
      col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.025;
      gl_FragColor = vec4(col, 1.0);
    }`;

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

  const setCssPalette = (theme) => {
    const root = document.documentElement.style;
    root.setProperty("--bg1", theme.colors[0]);
    root.setProperty("--bg2", theme.colors[1]);
    root.setProperty("--fx", theme.colors[2]);
  };

  /* Sin WebGL queda el degradado de CSS con la misma paleta. */
  const fallback = {
    available: false,
    set: setCssPalette,
    setPaused() {}
  };
  if (!gl) { canvas.hidden = true; return fallback; }

  const compile = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(shader));
    return shader;
  };

  let uniforms = {};
  const setup = () => {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn(gl.getProgramInfoLog(program));
      return false;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(
      ["uRes", "uMouse", "uTime", "uModeA", "uModeB", "uMix", "uA1", "uA2", "uA3", "uB1", "uB2", "uB3"]
        .map((name) => [name, gl.getUniformLocation(program, name)]));
    return true;
  };
  if (!setup()) { canvas.hidden = true; return fallback; }

  const DURATION = 1.8;
  let from = null, to = null, queued = null;
  let mix = 1, time = 12, last = 0, frame = 0, paused = false;
  const mouse = { x: 0.5, y: 0.55, tx: 0.5, ty: 0.55 };

  const resize = () => {
    /* Menos píxeles que la pantalla: el fondo es difuso y así consume poco. */
    const scale = Math.min(window.devicePixelRatio || 1, 2) * (innerWidth < 800 ? 0.42 : 0.55);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = () => {
    if (!to) return;
    const a = from || to;
    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform2f(uniforms.uMouse, mouse.x, mouse.y);
    gl.uniform1f(uniforms.uTime, time);
    gl.uniform1f(uniforms.uModeA, a.mode);
    gl.uniform1f(uniforms.uModeB, to.mode);
    gl.uniform1f(uniforms.uMix, mix * mix * (3 - 2 * mix));
    ["uA1", "uA2", "uA3"].forEach((n, i) => gl.uniform3fv(uniforms[n], rgb(a.colors[i])));
    ["uB1", "uB2", "uB3"].forEach((n, i) => gl.uniform3fv(uniforms[n], rgb(to.colors[i])));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const same = (a, b) => a && b && a.mode === b.mode && a.colors.join() === b.colors.join();

  const start = (theme) => {
    from = to;
    to = theme;
    mix = from && !paused ? 0 : 1;
    setCssPalette(theme);
    if (paused) draw();
  };

  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    const dt = Math.min((now - last) / 1000, 0.1);
    if (dt < 1 / 45) return;
    last = now;
    time = (time + dt) % 3600;
    mouse.x += (mouse.tx - mouse.x) * Math.min(dt * 5, 1);
    mouse.y += (mouse.ty - mouse.y) * Math.min(dt * 5, 1);
    if (mix < 1) {
      /* Si ya hay otro cambio esperando, la transición actual se apura. */
      mix = Math.min(1, mix + (dt / DURATION) * (queued ? 3.5 : 1));
    } else if (queued) {
      const next = queued;
      queued = null;
      start(next);
    }
    draw();
  };

  const run = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!paused && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    }
  };

  addEventListener("resize", () => { resize(); draw(); });
  addEventListener("pointermove", (event) => {
    mouse.tx = event.clientX / innerWidth;
    mouse.ty = 1 - event.clientY / innerHeight;
  }, { passive: true });
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); cancelAnimationFrame(frame); });
  canvas.addEventListener("webglcontextrestored", () => { if (setup()) { resize(); draw(); run(); } });

  resize();

  return {
    available: true,
    set(theme) {
      if (paused || !to) { queued = null; if (!same(theme, to)) start(theme); draw(); run(); return; }
      if (mix < 1) { queued = same(theme, to) ? null : theme; return; }
      if (!same(theme, to)) start(theme);
    },
    setPaused(value) {
      paused = value;
      if (paused) {
        if (queued) { to = queued; queued = null; setCssPalette(to); }
        mix = 1;
        draw();
      }
      run();
    }
  };
})();
