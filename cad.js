/* CM포켓 - 도면 보기 + 길이 측정 (DXF 직접 해석, 외부 라이브러리 없음) */
export function mountCad(signal) {
  const $ = (id) => document.getElementById(id);
  const listen = (target, event, handler, options) =>
    target.addEventListener(event, handler, { ...options, signal });

  const ACI = [
    '#000',
    '#ff0000',
    '#ffff00',
    '#00ff00',
    '#00ffff',
    '#0000ff',
    '#ff00ff',
    '#ffffff',
    '#808080',
    '#c0c0c0',
  ];

  function aci(c) {
    if (c == null || c < 0) return '#ffffff';
    if (c < 10) return ACI[c] || '#ffffff';

    if (c >= 250) {
      const g = Math.round(51 + (c - 250) * 40.8);
      return `rgb(${g},${g},${g})`;
    }

    const h = Math.floor((c - 10) / 10) * 15,
      v = (c % 10) >> 1,
      odd = c % 2;
    const val = [1, 0.8, 0.6, 0.5, 0.3][v],
      sat = odd ? 0.5 : 1;

    const f = (n) => {
      const k = (n + h / 60) % 6;
      return val * (1 - sat * Math.max(0, Math.min(k, 4 - k, 1)));
    };

    return `rgb(${Math.round(f(5) * 255)},${Math.round(f(3) * 255)},${Math.round(f(1) * 255)})`;
  }

  const UNITS = {
    0: ['', '도면 단위'],
    1: ['in', '인치'],
    2: ['ft', '피트'],
    4: ['mm', 'mm'],
    5: ['cm', 'cm'],
    6: ['m', 'm'],
  };

  /* ---------- DXF 해석 ---------- */
  function decode(buf) {
    const u8 = new Uint8Array(buf);

    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(u8);
    } catch {}

    try {
      return new TextDecoder('euc-kr').decode(u8);
    } catch {}

    return new TextDecoder('latin1').decode(u8);
  }

  function readPairs(text) {
    const L = text.split(/\r?\n/),
      out = [];

    for (let i = 0; i + 1 < L.length; i += 2) {
      const c = parseInt(L[i], 10);
      if (isNaN(c)) {
        i--;
        continue;
      }
      out.push([c, L[i + 1]]);
    }

    return out;
  }

  function entityList(P, i, endTags) {
    // returns [entities, nextIndex]
    const ents = [];
    let cur = null;

    for (; i < P.length; i++) {
      const [c, v] = P[i];

      if (c === 0) {
        if (cur) ents.push(cur);
        if (endTags.includes(v.trim())) {
          return [ents, i];
        }
        cur = { type: v.trim(), g: [] };
        continue;
      }

      if (cur) cur.g.push([c, v]);
    }

    if (cur) ents.push(cur);

    return [ents, i];
  }

  const num = (v) => parseFloat(v);

  function get(e, c, d) {
    for (const [k, v] of e.g) if (k === c) return v;
    return d;
  }

  function getN(e, c, d) {
    const v = get(e, c);
    return v == null ? d : num(v);
  }

  function parseDXF(text) {
    const P = readPairs(text);
    const D = { units: 0, layers: {}, blocks: {}, ents: [] };
    let i = 0;

    while (i < P.length) {
      if (P[i][0] === 0 && P[i][1].trim() === 'SECTION') {
        const name = ((P[i + 1] && P[i + 1][1]) || '').trim();
        i += 2;

        if (name === 'HEADER') {
          for (
            ;
            i < P.length && !(P[i][0] === 0 && P[i][1].trim() === 'ENDSEC');
            i++
          ) {
            if (P[i][0] === 9 && P[i][1].trim() === '$INSUNITS' && P[i + 1])
              D.units = parseInt(P[i + 1][1], 10) || 0;
          }
        } else if (name === 'TABLES') {
          for (
            ;
            i < P.length && !(P[i][0] === 0 && P[i][1].trim() === 'ENDSEC');
            i++
          ) {
            if (P[i][0] === 0 && P[i][1].trim() === 'LAYER') {
              let n = '',
                col = 7,
                fl = 0;
              let j = i + 1;

              for (; j < P.length && P[j][0] !== 0; j++) {
                const [c, v] = P[j];
                if (c === 2) n = v.trim();
                else if (c === 62) col = parseInt(v, 10);
                else if (c === 70) fl = parseInt(v, 10);
              }

              if (n)
                D.layers[n] = {
                  color: Math.abs(col),
                  off: col < 0 || (fl & 1) === 1,
                };

              i = j - 1;
            }
          }
        } else if (name === 'BLOCKS') {
          for (
            ;
            i < P.length && !(P[i][0] === 0 && P[i][1].trim() === 'ENDSEC');
          ) {
            if (P[i][0] === 0 && P[i][1].trim() === 'BLOCK') {
              let j = i + 1,
                bn = '',
                bx = 0,
                by = 0;

              for (; j < P.length && P[j][0] !== 0; j++) {
                const [c, v] = P[j];
                if (c === 2) bn = v.trim();
                else if (c === 10) bx = num(v);
                else if (c === 20) by = num(v);
              }

              const [ents, k] = entityList(P, j, ['ENDBLK']);
              D.blocks[bn] = { x: bx, y: by, ents };
              i = k + 1;
              while (i < P.length && P[i][0] !== 0) i++;
            } else i++;
          }
        } else if (name === 'ENTITIES') {
          const [ents, k] = entityList(P, i, ['ENDSEC']);
          D.ents = ents;
          i = k;
        } else {
          while (
            i < P.length &&
            !(P[i][0] === 0 && P[i][1].trim() === 'ENDSEC')
          )
            i++;
        }
      }

      i++;
    }

    return D;
  }

  /* ---------- 도형으로 변환 ---------- */
  const mul = (A, B) => [
    A[0] * B[0] + A[2] * B[1],
    A[1] * B[0] + A[3] * B[1],
    A[0] * B[2] + A[2] * B[3],
    A[1] * B[2] + A[3] * B[3],
    A[0] * B[4] + A[2] * B[5] + A[4],
    A[1] * B[4] + A[3] * B[5] + A[5],
  ];

  const I = [1, 0, 0, 1, 0, 0];

  const ap = (M, x, y) => [
    M[0] * x + M[2] * y + M[4],
    M[1] * x + M[3] * y + M[5],
  ];

  function arcPts(cx, cy, r, a0, a1, out) {
    // radians, ccw
    while (a1 <= a0) a1 += Math.PI * 2;
    const n = Math.max(8, Math.min(180, Math.ceil((a1 - a0) / (Math.PI / 48))));

    for (let k = 0; k <= n; k++) {
      const a = a0 + ((a1 - a0) * k) / n;
      out.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
    }

    return out;
  }

  function bulgePts(x1, y1, x2, y2, b, out) {
    if (!b) {
      out.push(x2, y2);
      return;
    }

    const th = 4 * Math.atan(b),
      dx = x2 - x1,
      dy = y2 - y1,
      c = Math.hypot(dx, dy);
    if (!c) {
      out.push(x2, y2);
      return;
    }

    const r = c / (2 * Math.sin(th / 2)),
      mx = (x1 + x2) / 2,
      my = (y1 + y2) / 2,
      h = r * Math.cos(th / 2);
    const cx = mx - (h * dy) / c,
      cy = my + (h * dx) / c;
    let a0 = Math.atan2(y1 - cy, x1 - cx),
      a1 = Math.atan2(y2 - cy, x2 - cx);
    const tmp = [];

    if (b > 0) arcPts(cx, cy, Math.abs(r), a0, a1, tmp);
    else {
      arcPts(cx, cy, Math.abs(r), a1, a0, tmp);
      const rv = [];
      for (let k = tmp.length - 2; k >= 0; k -= 2) rv.push(tmp[k], tmp[k + 1]);
      tmp.length = 0;
      tmp.push(...rv);
    }

    for (let k = 2; k < tmp.length; k++) out.push(tmp[k]);
  }

  function splinePts(e) {
    const deg = getN(e, 71, 3),
      knots = [],
      cp = [],
      fit = [];
    let w = [];

    for (let k = 0; k < e.g.length; k++) {
      const [c, v] = e.g[k];

      if (c === 40) knots.push(num(v));
      else if (c === 10) cp.push([num(v), 0]);
      else if (c === 20 && cp.length) cp[cp.length - 1][1] = num(v);
      else if (c === 11) fit.push([num(v), 0]);
      else if (c === 21 && fit.length) fit[fit.length - 1][1] = num(v);
      else if (c === 41) w.push(num(v));
    }

    if (cp.length > deg && knots.length === cp.length + deg + 1) {
      if (w.length !== cp.length) w = cp.map(() => 1);
      const out = [],
        t0 = knots[deg],
        t1 = knots[cp.length],
        n = Math.min(400, cp.length * 12);

      for (let s = 0; s <= n; s++) {
        let t = t0 + ((t1 - t0) * s) / n;
        if (s === n) t -= 1e-9 * (t1 - t0);
        let k = deg;
        while (k < cp.length - 1 && knots[k + 1] <= t) k++;
        const d = [];

        for (let j = 0; j <= deg; j++) {
          const p = cp[k - deg + j],
            ww = w[k - deg + j];
          d.push([p[0] * ww, p[1] * ww, ww]);
        }

        for (let r = 1; r <= deg; r++)
          for (let j = deg; j >= r; j--) {
            const i2 = k - deg + j,
              a = (t - knots[i2]) / (knots[i2 + deg - r + 1] - knots[i2] || 1);
            for (let q = 0; q < 3; q++)
              d[j][q] = (1 - a) * d[j - 1][q] + a * d[j][q];
          }

        out.push(d[deg][0] / d[deg][2], d[deg][1] / d[deg][2]);
      }

      return out;
    }

    const src = fit.length ? fit : cp;

    if (fit.length > 2) {
      const out = [];

      for (let i = 0; i < fit.length - 1; i++) {
        const p0 = fit[Math.max(0, i - 1)],
          p1 = fit[i],
          p2 = fit[i + 1],
          p3 = fit[Math.min(fit.length - 1, i + 2)];

        for (let k = 0; k < 12; k++) {
          const t = k / 12,
            t2 = t * t,
            t3 = t2 * t;
          out.push(
            ...[0, 1].map(
              (j) =>
                0.5 *
                (2 * p1[j] +
                  (-p0[j] + p2[j]) * t +
                  (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 +
                  (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3),
            ),
          );
        }
      }

      const L = fit[fit.length - 1];
      out.push(L[0], L[1]);

      return out;
    }

    return src.flat();
  }

  function cleanMText(s) {
    return s
      .replace(/\\P/g, '\n')
      .replace(/\\[ACFHQTWfhqtw][^;]*;/g, '')
      .replace(/\\[LlOoKkX]/g, '')
      .replace(/\\S([^;]*);/g, (m, a) => a.replace(/[#^]/, '/'))
      .replace(/\\U\+([0-9A-Fa-f]{4})/g, (m, h) =>
        String.fromCharCode(parseInt(h, 16)),
      )
      .replace(/[{}]/g, '')
      .replace(/%%[cC]/g, 'Ø')
      .replace(/%%[dD]/g, '°')
      .replace(/%%[pP]/g, '±')
      .replace(/%%[uUoO]/g, '');
  }

  function mkPoly(q) {
    let x0 = 1 / 0,
      y0 = 1 / 0,
      x1 = -1 / 0,
      y1 = -1 / 0;

    for (const [x, y] of q) {
      x0 = Math.min(x0, x);
      y0 = Math.min(y0, y);
      x1 = Math.max(x1, x);
      y1 = Math.max(y1, y);
    }

    return { q, b: [x0, y0, x1, y1] };
  }

  function inPoly(c, x, y) {
    const b = c.b;
    if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) return false;

    const q = c.q;
    let r = false;

    for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
      const [xi, yi] = q[i],
        [xj, yj] = q[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
        r = !r;
    }

    return r;
  }

  function clipLine(W, c, out) {
    // 폴리선을 경계 다각형 안쪽 부분만 남김
    const b = c.b;
    let x0 = 1 / 0,
      y0 = 1 / 0,
      x1 = -1 / 0,
      y1 = -1 / 0;

    for (let k = 0; k < W.length; k += 2) {
      const x = W[k],
        y = W[k + 1];
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }

    if (x1 < b[0] || x0 > b[2] || y1 < b[1] || y0 > b[3]) return;

    const q = c.q,
      n = q.length;
    let cur = null;

    const emit = (x, y) => {
      if (!cur) {
        cur = [x, y];
      } else {
        const lx = cur[cur.length - 2],
          ly = cur[cur.length - 1];
        if (lx !== x || ly !== y) cur.push(x, y);
      }
    };

    const flush = () => {
      if (cur && cur.length >= 4) out.push(cur);
      cur = null;
    };

    for (let k = 0; k + 3 < W.length; k += 2) {
      const ax = W[k],
        ay = W[k + 1],
        bx = W[k + 2],
        by = W[k + 3],
        dx = bx - ax,
        dy = by - ay;
      const ts = [0, 1];

      for (let i = 0, j = n - 1; i < n; j = i++) {
        const [px, py] = q[j],
          ex = q[i][0] - px,
          ey = q[i][1] - py;
        const den = dx * ey - dy * ex;
        if (!den) continue;

        const t = ((px - ax) * ey - (py - ay) * ex) / den,
          u = ((px - ax) * dy - (py - ay) * dx) / den;
        if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.push(t);
      }

      ts.sort((p, r) => p - r);

      for (let i = 0; i + 1 < ts.length; i++) {
        const t0 = ts[i],
          t1 = ts[i + 1];
        if (t1 - t0 < 1e-12) continue;

        const tm = (t0 + t1) / 2;
        if (inPoly(c, ax + dx * tm, ay + dy * tm)) {
          emit(ax + dx * t0, ay + dy * t0);
          emit(ax + dx * t1, ay + dy * t1);
        } else flush();
      }
    }

    flush();
  }

  function build(D) {
    const G = {
      paths: new Map(),
      texts: [],
      snaps: [],
      units: D.units,
      count: 0,
    };
    const lay = (n) => D.layers[n] || { color: 7, off: false };

    let CL = null; // 현재 적용 중인 외부참조 자르기 경계(XCLIP) 목록

    const addPoly = (col, pts, closed, M, snapEnds) => {
      if (pts.length < 4) return;

      const W = new Array(pts.length);

      for (let k = 0; k < pts.length; k += 2) {
        const p = ap(M, pts[k], pts[k + 1]);
        W[k] = p[0];
        W[k + 1] = p[1];
      }

      if (closed) {
        W.push(W[0], W[1]);
      }
      let parts = [W];

      if (CL) {
        for (const c of CL) {
          const nx = [];
          for (const w of parts) clipLine(w, c, nx);
          parts = nx;
          if (!parts.length) return;
        }
      }

      let a = G.paths.get(col);
      if (!a) {
        a = [];
        G.paths.set(col, a);
      }

      for (const w of parts) {
        a.push(w);
        G.count++;
      }

      if (snapEnds)
        for (const [x, y, t] of snapEnds(W))
          if (!CL || CL.every((c) => inPoly(c, x, y))) G.snaps.push(x, y, t);
    };

    const vtxSnaps = (W) => {
      const s = [];

      for (let k = 0; k < W.length; k += 2) {
        s.push([W[k], W[k + 1], 0]);
        if (k + 3 < W.length)
          s.push([(W[k] + W[k + 2]) / 2, (W[k + 1] + W[k + 3]) / 2, 1]);
      }

      return s;
    };

    const endSnaps = (W) => [
      [W[0], W[1], 0],
      [W[W.length - 2], W[W.length - 1], 0],
    ];

    function walk(ents, M, depth, inhColor, inhLayer) {
      if (depth > 12) return;

      let poly = null;

      for (const e of ents) {
        if (getN(e, 67, 0) === 1) continue;

        let L = get(e, 8, '0').trim();

        if (L === '0' && inhLayer) L = inhLayer;
        const ly = lay(L);
        if (ly.off && e.type !== 'VERTEX' && e.type !== 'SEQEND') continue;

        let c = getN(e, 62, 256);

        const col =
          c === 256 ? aci(ly.color) : c === 0 ? inhColor || aci(7) : aci(c);
        const tc = get(e, 420);
        const color = tc
          ? '#' + (parseInt(tc, 10) & 0xffffff).toString(16).padStart(6, '0')
          : col;

        const ez = getN(e, 230, 1),
          Mo = ez < 0 ? mul(M, [-1, 0, 0, 1, 0, 0]) : M;

        switch (e.type) {
          case 'LINE': {
            const p = [
              getN(e, 10, 0),
              getN(e, 20, 0),
              getN(e, 11, 0),
              getN(e, 21, 0),
            ];
            addPoly(color, p, false, M, vtxSnaps);
            break;
          }

          case 'LWPOLYLINE': {
            const v = [];

            for (const [k, val] of e.g) {
              if (k === 10) v.push([num(val), 0, 0]);
              else if (k === 20 && v.length) v[v.length - 1][1] = num(val);
              else if (k === 42 && v.length) v[v.length - 1][2] = num(val);
            }

            if (!v.length) break;

            const closed = (getN(e, 70, 0) & 1) === 1;
            const pts = [v[0][0], v[0][1]];

            for (let k = 1; k < v.length; k++)
              bulgePts(
                v[k - 1][0],
                v[k - 1][1],
                v[k][0],
                v[k][1],
                v[k - 1][2],
                pts,
              );

            if (closed && v.length > 1)
              bulgePts(
                v[v.length - 1][0],
                v[v.length - 1][1],
                v[0][0],
                v[0][1],
                v[v.length - 1][2],
                pts,
              );

            const vs = [];

            for (const q of v) {
              const p = ap(Mo, q[0], q[1]);
              vs.push([p[0], p[1], 0]);
            }

            addPoly(color, pts, false, Mo, () =>
              vs.concat(
                v
                  .slice(1)
                  .map((q, k) => {
                    if (v[k][2]) return null;
                    const a = ap(Mo, v[k][0], v[k][1]),
                      b = ap(Mo, q[0], q[1]);
                    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1];
                  })
                  .filter(Boolean),
              ),
            );
            break;
          }

          case 'POLYLINE': {
            const fl = getN(e, 70, 0);
            poly =
              fl & (16 | 64)
                ? null
                : { color, closed: (fl & 1) === 1, v: [], M: Mo };
            break;
          }

          case 'VERTEX': {
            if (poly && !(getN(e, 70, 0) & 16))
              poly.v.push([getN(e, 10, 0), getN(e, 20, 0), getN(e, 42, 0)]);
            break;
          }

          case 'SEQEND': {
            if (poly && poly.v.length) {
              const v = poly.v,
                pts = [v[0][0], v[0][1]];

              for (let k = 1; k < v.length; k++)
                bulgePts(
                  v[k - 1][0],
                  v[k - 1][1],
                  v[k][0],
                  v[k][1],
                  v[k - 1][2],
                  pts,
                );

              if (poly.closed)
                bulgePts(
                  v[v.length - 1][0],
                  v[v.length - 1][1],
                  v[0][0],
                  v[0][1],
                  v[v.length - 1][2],
                  pts,
                );

              addPoly(poly.color, pts, false, poly.M, (W) =>
                v.map((q) => {
                  const p = ap(poly.M, q[0], q[1]);
                  return [p[0], p[1], 0];
                }),
              );
            }

            poly = null;
            break;
          }

          case 'CIRCLE': {
            const cx = getN(e, 10, 0),
              cy = getN(e, 20, 0),
              r = getN(e, 40, 0);
            const pts = arcPts(cx, cy, r, 0, Math.PI * 2, []);
            addPoly(color, pts, false, Mo, () => {
              const s = [
                [cx, cy, 2],
                [cx + r, cy, 0],
                [cx - r, cy, 0],
                [cx, cy + r, 0],
                [cx, cy - r, 0],
              ];

              return s.map((q) => {
                const p = ap(Mo, q[0], q[1]);
                return [p[0], p[1], q[2]];
              });
            });
            break;
          }

          case 'ARC': {
            const cx = getN(e, 10, 0),
              cy = getN(e, 20, 0),
              r = getN(e, 40, 0),
              a0 = (getN(e, 50, 0) * Math.PI) / 180,
              a1 = (getN(e, 51, 360) * Math.PI) / 180;
            const pts = arcPts(cx, cy, r, a0, a1, []);
            addPoly(color, pts, false, Mo, (W) => {
              const c = ap(Mo, cx, cy);

              return [
                [W[0], W[1], 0],
                [W[W.length - 2], W[W.length - 1], 0],
                [c[0], c[1], 2],
              ];
            });
            break;
          }

          case 'ELLIPSE': {
            const cx = getN(e, 10, 0),
              cy = getN(e, 20, 0),
              mx = getN(e, 11, 1),
              my = getN(e, 21, 0),
              ra = getN(e, 40, 1),
              t0 = getN(e, 41, 0),
              t1 = getN(e, 42, Math.PI * 2);

            const R = Math.hypot(mx, my),
              rot = Math.atan2(my, mx),
              pts = [];
            let b = t1;
            while (b <= t0) b += Math.PI * 2;
            const n = 96;

            for (let k = 0; k <= n; k++) {
              const t = t0 + ((b - t0) * k) / n,
                x = R * Math.cos(t),
                y = R * ra * Math.sin(t);
              pts.push(
                cx + x * Math.cos(rot) - y * Math.sin(rot),
                cy + x * Math.sin(rot) + y * Math.cos(rot),
              );
            }

            addPoly(color, pts, false, Mo, endSnaps);
            break;
          }

          case 'SPLINE': {
            const pts = splinePts(e);
            addPoly(color, pts, false, M, endSnaps);
            break;
          }

          case 'SOLID':
          case 'TRACE': {
            const q = [
              [10, 20],
              [11, 21],
              [13, 23],
              [12, 22],
            ].map(([a, b]) => [getN(e, a, 0), getN(e, b, 0)]);
            addPoly(color, q.flat(), true, Mo, null);
            break;
          }

          case '3DFACE': {
            const q = [
              [10, 20],
              [11, 21],
              [12, 22],
              [13, 23],
            ].map(([a, b]) => [getN(e, a, 0), getN(e, b, 0)]);
            addPoly(color, q.flat(), true, M, null);
            break;
          }

          case 'TEXT':
          case 'ATTRIB':
          case 'MTEXT': {
            if (e.type === 'ATTRIB' && getN(e, 70, 0) & 1) break;

            let s = '';

            if (e.type === 'MTEXT') {
              for (const [k, v] of e.g) if (k === 3) s += v;
              s += get(e, 1, '');
              s = cleanMText(s);
            } else s = cleanMText(get(e, 1, ''));

            if (!s.trim()) break;

            const h = getN(e, 40, 1);
            let x = getN(e, 10, 0),
              y = getN(e, 20, 0),
              rot = (getN(e, 50, 0) * Math.PI) / 180,
              al = 0,
              vl = 0;

            if (e.type === 'MTEXT') {
              const dx = get(e, 11);
              if (dx != null) rot = Math.atan2(getN(e, 21, 0), num(dx));
              const ap7 = getN(e, 71, 1);
              al = (ap7 - 1) % 3;
              vl = [3, 2, 0][Math.floor((ap7 - 1) / 3)];
            } else {
              const h72 = getN(e, 72, 0),
                v73 = getN(e, 73, 0);

              if (h72 || v73) {
                const x2 = get(e, 11);
                if (x2 != null) {
                  x = num(x2);
                  y = getN(e, 21, 0);
                }
              }

              al = h72 === 1 || h72 === 4 ? 1 : h72 === 2 ? 2 : 0;
              vl = v73;
            }

            const p = ap(Mo, x, y),
              dir = ap(Mo, x + Math.cos(rot), y + Math.sin(rot)),
              up = ap(Mo, x - Math.sin(rot), y + Math.cos(rot));
            if (CL && !CL.every((c) => inPoly(c, p[0], p[1]))) break;

            G.texts.push({
              x: p[0],
              y: p[1],
              ux: dir[0] - p[0],
              uy: dir[1] - p[1],
              vx: up[0] - p[0],
              vy: up[1] - p[1],
              h,
              s,
              al,
              vl,
              color,
            });
            break;
          }

          case 'INSERT':
          case 'DIMENSION': {
            const bn = get(e, 2, '').trim(),
              B = D.blocks[bn];
            if (!B) break;

            if (e.type === 'DIMENSION') {
              walk(B.ents, M, depth + 1, color, L);
              break;
            }

            const ix = getN(e, 10, 0),
              iy = getN(e, 20, 0),
              sx = getN(e, 41, 1),
              sy = getN(e, 42, 1),
              r = (getN(e, 50, 0) * Math.PI) / 180;

            const nc = Math.max(1, getN(e, 70, 1)),
              nr = Math.max(1, getN(e, 71, 1)),
              cs = getN(e, 44, 0),
              rs = getN(e, 45, 0);

            for (let a = 0; a < nr; a++)
              for (let b = 0; b < nc; b++) {
                const cos = Math.cos(r),
                  sin = Math.sin(r),
                  ox = b * cs,
                  oy = a * rs;
                const T = [
                  cos * sx,
                  sin * sx,
                  -sin * sy,
                  cos * sy,
                  ix + cos * ox - sin * oy,
                  iy + sin * ox + cos * oy,
                ];
                const Mb = mul(mul(Mo, T), [1, 0, 0, 1, -B.x, -B.y]);
                const prev = CL;
                if (e.clip) {
                  const q = e.clip.map(([x, y]) => ap(Mb, x, y));
                  CL = (CL || []).concat([mkPoly(q)]);
                }

                walk(B.ents, Mb, depth + 1, color, L);
                CL = prev;
              }

            break;
          }
        }
      }
    }

    walk(D.ents, I, 0, null, null);

    // 범위 (이상치 제외)
    const xs = [],
      ys = [];
    let step = 1;
    const tot = G.snaps.length / 3;
    if (tot > 20000) step = Math.ceil(tot / 20000);

    for (let k = 0; k < G.snaps.length; k += 3 * step) {
      xs.push(G.snaps[k]);
      ys.push(G.snaps[k + 1]);
    }

    if (!xs.length)
      for (const [, arr] of G.paths)
        for (const W of arr)
          for (let k = 0; k < W.length; k += 2) {
            xs.push(W[k]);
            ys.push(W[k + 1]);
          }

    xs.sort((a, b) => a - b);
    ys.sort((a, b) => a - b);
    const q = (a, f) =>
      a[Math.min(a.length - 1, Math.max(0, Math.floor(a.length * f)))];
    G.box = xs.length
      ? [q(xs, 0.005), q(ys, 0.005), q(xs, 0.995), q(ys, 0.995)]
      : [0, 0, 100, 100];
    G.full = xs.length
      ? [xs[0], ys[0], xs[xs.length - 1], ys[ys.length - 1]]
      : G.box;

    // Path2D
    G.p2 = [];

    for (const [col, arr] of G.paths) {
      const p = new Path2D();

      for (const W of arr) {
        p.moveTo(W[0], W[1]);
        for (let k = 2; k < W.length; k += 2) p.lineTo(W[k], W[k + 1]);
      }

      G.p2.push([col, p]);
    }

    // 스냅 격자
    const S = G.snaps,
      n = S.length / 3,
      bw = G.full[2] - G.full[0] || 1,
      bh = G.full[3] - G.full[1] || 1,
      cell = Math.max(bw, bh) / 512;
    G.grid = { cell, x0: G.full[0], y0: G.full[1], m: new Map() };

    for (let k = 0; k < n; k++) {
      const key =
        Math.floor((S[k * 3] - G.grid.x0) / cell) +
        ',' +
        Math.floor((S[k * 3 + 1] - G.grid.y0) / cell);
      let a = G.grid.m.get(key);
      if (!a) {
        a = [];
        G.grid.m.set(key, a);
      }

      a.push(k);
    }

    // 선분 격자 (교차점·수직점·근처점 계산용)
    const sc = Math.max(bw, bh) / 256,
      SG = { cell: sc, x0: G.full[0], y0: G.full[1], m: new Map(), P: [] };

    const addc = (i, j, v) => {
      const key = i + ',' + j;
      let a = SG.m.get(key);
      if (!a) {
        a = [];
        SG.m.set(key, a);
      }

      a.push(v);
    };

    for (const [, arr] of G.paths)
      for (const W of arr) {
        const pi = SG.P.length;
        SG.P.push(W);

        for (let k = 0; k + 3 < W.length; k += 2) {
          const v = pi * 65536 + k / 2;
          if (k / 2 >= 65536) break;

          const ax = (W[k] - SG.x0) / sc,
            ay = (W[k + 1] - SG.y0) / sc,
            bx = (W[k + 2] - SG.x0) / sc,
            by = (W[k + 3] - SG.y0) / sc;
          const i0 = Math.floor(Math.min(ax, bx)),
            i1 = Math.floor(Math.max(ax, bx)),
            j0 = Math.floor(Math.min(ay, by)),
            j1 = Math.floor(Math.max(ay, by));

          if ((i1 - i0 + 1) * (j1 - j0 + 1) <= 16) {
            for (let i = i0; i <= i1; i++)
              for (let j = j0; j <= j1; j++) addc(i, j, v);
          } else {
            const L = Math.hypot(bx - ax, by - ay),
              m = Math.ceil(L * 2) + 1;
            let last = '';

            for (let t = 0; t <= m; t++) {
              const x = ax + ((bx - ax) * t) / m,
                y = ay + ((by - ay) * t) / m;

              for (const [di, dj] of [
                [0, 0],
                [1, 0],
                [-1, 0],
                [0, 1],
                [0, -1],
              ]) {
                const i = Math.floor(x) + di,
                  j = Math.floor(y) + dj,
                  kk = i + ',' + j;
                if (kk === last) continue;
                const a = SG.m.get(kk);
                if (a && a[a.length - 1] === v) continue;
                addc(i, j, v);
              }

              last = '';
            }
          }
        }
      }

    G.sg = SG;

    return G;
  }

  /* ---------- DWG (LibreDWG 오픈소스 해석기, GPL-3.0, 필요할 때만 불러옴) ---------- */
  let dwgLib = null;

  async function loadDwgLib() {
    if (dwgLib) return dwgLib;

    const m = await import(
      new URL('dwg/dist/libredwg-web.js', document.baseURI).href
    );
    dwgLib = {
      m,
      lib: await m.LibreDwg.create(new URL('dwg/wasm', document.baseURI).href),
    };

    return dwgLib;
  }

  const deg = (r) => ((r || 0) * 180) / Math.PI;

  function dwgEnt(e, X) {
    const g = [],
      P = (c, v) => g.push([c, String(v)]),
      pt = (c, p) => {
        if (p) {
          P(c, p.x || 0);
          P(c + 10, p.y || 0);
        }
      };

    P(8, e.layer || '0');
    P(62, e.colorIndex == null ? 256 : e.colorIndex);
    if (e.extrusionDirection && e.extrusionDirection.z < 0) P(230, -1);
    const out = [{ type: e.type, g }];

    switch (e.type) {
      case 'LINE':
        pt(10, e.startPoint);
        pt(11, e.endPoint);
        break;

      case 'LWPOLYLINE':
        P(70, e.flag & 512 ? 1 : 0);
        for (const v of e.vertices || []) {
          P(10, v.x);
          P(20, v.y);
          if (v.bulge) P(42, v.bulge);
        }
        break;

      case 'POLYLINE2D':
      case 'POLYLINE3D': {
        out[0].type = 'POLYLINE';
        P(70, e.flag || 0);

        for (const v of e.vertices || []) {
          out.push({
            type: 'VERTEX',
            g: [
              [10, String(v.x)],
              [20, String(v.y)],
              [42, String(v.bulge || 0)],
              [70, String(v.flag & 16)],
            ],
          });
        }

        out.push({ type: 'SEQEND', g: [] });
        break;
      }

      case 'CIRCLE':
        pt(10, e.center);
        P(40, e.radius);
        break;

      case 'ARC':
        pt(10, e.center);
        P(40, e.radius);
        P(50, deg(e.startAngle));
        P(51, deg(e.endAngle));
        break;

      case 'ELLIPSE':
        pt(10, e.center);
        pt(11, e.majorAxisEndPoint);
        P(40, e.axisRatio);
        P(41, e.startAngle || 0);
        P(42, e.endAngle == null ? Math.PI * 2 : e.endAngle);
        break;

      case 'SPLINE':
        P(71, e.degree || 3);
        for (const k of e.knots || []) P(40, k);
        for (const c of e.controlPoints || []) {
          P(10, c.x);
          P(20, c.y);
        }
        for (const w of e.weights || []) P(41, w);
        for (const f of e.fitPoints || []) {
          P(11, f.x);
          P(21, f.y);
        }
        break;

      case 'TEXT': {
        const t = e;
        P(1, t.text || '');
        P(40, t.textHeight || 1);
        P(50, deg(t.rotation));
        pt(10, t.startPoint);

        if (t.halign || t.valign) {
          P(72, t.halign || 0);
          P(73, t.valign || 0);
          pt(11, t.endPoint);
        }

        break;
      }

      case 'MTEXT':
        P(1, e.text || '');
        P(40, e.textHeight || 1);
        pt(10, e.insertionPoint);
        P(71, e.attachmentPoint || 1);
        if (e.direction) {
          P(11, e.direction.x);
          P(21, e.direction.y);
        }
        break;

      case 'INSERT': {
        P(2, e.name);
        pt(10, e.insertionPoint);
        P(41, e.xScale ?? 1);
        P(42, e.yScale ?? 1);
        P(50, deg(e.rotation));
        P(70, e.columnCount || 1);
        P(71, e.rowCount || 1);
        P(44, e.columnSpacing || 0);
        P(45, e.rowSpacing || 0);

        for (const a of e.attribs || []) {
          if (a.flags & 1) continue;

          const t = a.text || {};
          out.push({
            type: 'TEXT',
            g: [
              [8, a.layer || '0'],
              [62, String(a.colorIndex ?? 256)],
              [1, t.text || ''],
              [40, String(t.textHeight || 1)],
              [50, String(deg(t.rotation))],
              [10, String(t.startPoint?.x || 0)],
              [20, String(t.startPoint?.y || 0)],
            ].concat(
              t.halign || t.valign
                ? [
                    [72, String(t.halign || 0)],
                    [73, String(t.valign || 0)],
                    [11, String(t.endPoint?.x || 0)],
                    [21, String(t.endPoint?.y || 0)],
                  ]
                : [],
            ),
          });
        }

        if (X && e.ownerDictionaryHardId) {
          const c = dwgClip(e, X);
          if (c) out[0].clip = c;
        }

        break;
      }

      case 'DIMENSION':
        P(2, e.name);
        break;

      case 'SOLID':
      case 'TRACE':
        pt(10, e.corner1);
        pt(11, e.corner2);
        pt(12, e.corner3);
        pt(13, e.corner4 || e.corner3);
        break;

      case '3DFACE':
        pt(10, e.corner1);
        pt(11, e.corner2);
        pt(12, e.corner3);
        pt(13, e.corner4 || e.corner3);
        break;

      default:
        return [];
    }

    return out;
  }

  function dwgClip(e, X) {
    // INSERT → 확장사전 → ACAD_FILTER → SPATIAL(SPATIAL_FILTER)
    const d = X.dict[e.ownerDictionaryHardId],
      f = d && d.entries && X.dict[d.entries.ACAD_FILTER],
      s = f && f.entries && X.sf[f.entries.SPATIAL];
    if (!s || !s.vertices || s.vertices.length < 2) return null;

    let v = s.vertices.map((p) => [p.x, p.y]);

    if (v.length === 2) {
      const [[a, b], [c, d2]] = v;
      v = [
        [a, b],
        [c, b],
        [c, d2],
        [a, d2],
      ];
    }

    const m = s.invertBlockMatrix; // 경계 좌표 → 블록 좌표

    if (Array.isArray(m) && m.length >= 8)
      v = v.map(([x, y]) => [
        m[0] * x + m[1] * y + m[3],
        m[4] * x + m[5] * y + m[7],
      ]);

    return v;
  }

  function dwgToD(db) {
    const X = { dict: {}, sf: {} };
    for (const o of db.objects?.DICTIONARY || []) X.dict[o.handle] = o;
    for (const o of db.objects?.SPATIAL_FILTER || []) X.sf[o.handle] = o;
    const D = {
      units: db.header?.INSUNITS || 0,
      layers: {},
      blocks: {},
      ents: [],
    };

    for (const l of db.tables?.LAYER?.entries || [])
      D.layers[l.name] = {
        color: Math.abs(l.colorIndex ?? 7),
        off: !!(l.off || l.frozen) || l.colorIndex < 0,
      };

    for (const b of db.tables?.BLOCK_RECORD?.entries || []) {
      const ents = (b.entities || []).flatMap((e) => dwgEnt(e, X));

      if (b.name === '*Model_Space') D.ents = ents;
      else if (!/^\*Paper_Space/i.test(b.name))
        D.blocks[b.name] = {
          x: b.basePoint?.x || 0,
          y: b.basePoint?.y || 0,
          ents,
        };
    }

    if (!D.ents.length) {
      const ms = (db.tables?.BLOCK_RECORD?.entries || []).find(
        (b) => b.name === '*Model_Space',
      );
      D.ents = db.entities
        .filter((e) => !ms || e.ownerBlockRecordSoftId === ms.handle)
        .flatMap((e) => dwgEnt(e, X));
    }

    return D;
  }

  async function readDWG(buf, st) {
    st.textContent = 'DWG 해석기를 불러오는 중… (처음 한 번, 약 8MB)';
    const { m, lib } = await loadDwgLib();
    st.textContent = 'DWG 도면을 읽는 중…';
    await new Promise((r) => setTimeout(r, 30));
    const dwg = lib.dwg_read_data(new Uint8Array(buf), m.Dwg_File_Type.DWG);
    if (!dwg) throw new Error('DWG 파일을 해석하지 못했습니다');

    let db;

    try {
      db = lib.convert(dwg);
    } finally {
      try {
        lib.dwg_free(dwg);
      } catch {}
    }

    return dwgToD(db);
  }

  /* ---------- 화면 ---------- */
  let G = null,
    view = { s: 1, tx: 0, ty: 0 },
    tool = 'measure', // 'measure' | 'line' | 'select' | null
    lines = [], // 사용자가 그린 선 { a, b, color }, a가 고정점
    picked = null, // 선택한 선 또는 측정(results의 항목)
    lineColor = '#ffffff',
    snapOn = true,
    orthoOn = false,
    pts = [],
    results = [],
    hover = null,
    dpr = 1;

  // 사용자 선 두께(화면 px). 도면 선과 같은 기본 두께
  const LINE_WIDTH = 1;

  const cv = $('cadCv'),
    ctx = cv.getContext('2d');
  let viewport = null;

  function fitScale({ width, height }, [x0, y0, x1, y1]) {
    return Math.min(width / (x1 - x0 || 1), height / (y1 - y0 || 1)) * 0.92;
  }

  function fit(box) {
    if (!G || !viewport) return;
    const bounds = box || G.box,
      [x0, y0, x1, y1] = bounds;
    view.s = fitScale(viewport, bounds);
    view.tx = viewport.width / 2 - ((x0 + x1) / 2) * view.s;
    view.ty = viewport.height / 2 + ((y0 + y1) / 2) * view.s;
    draw();
  }

  function resize() {
    const next = cv.getBoundingClientRect();
    if (!next.width || !next.height) return;

    const prev = viewport;
    viewport = next;
    dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(next.width * dpr);
    cv.height = Math.round(next.height * dpr);
    if (G && !prev) {
      fit();
      return;
    }

    if (G) {
      // 화면 회전 및 창 크기 변경 시 중심 좌표와 전체 도면 대비 확대율을 유지한다.
      const ratio = fitScale(next, G.box) / fitScale(prev, G.box);
      view.tx = next.width / 2 + (view.tx - prev.width / 2) * ratio;
      view.ty = next.height / 2 + (view.ty - prev.height / 2) * ratio;
      view.s *= ratio;
      hover = null;
    }

    draw();
  }

  const toW = (sx, sy) => [(sx - view.tx) / view.s, (view.ty - sy) / view.s];
  const toS = (x, y) => [x * view.s + view.tx, view.ty - y * view.s];
  let raf = 0;

  function draw() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(paint);
  }

  function paint() {
    const W = cv.width,
      H = cv.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#16181d';
    ctx.fillRect(0, 0, W, H);
    if (!G) return;

    ctx.setTransform(
      view.s * dpr,
      0,
      0,
      -view.s * dpr,
      view.tx * dpr,
      view.ty * dpr,
    );
    ctx.lineWidth = 1 / view.s;
    ctx.lineJoin = 'round';

    for (const [col, p] of G.p2) {
      ctx.strokeStyle = col === '#000' || col === '#000000' ? '#fff' : col;
      ctx.stroke(p);
    }

    // 글자
    const r = cv.getBoundingClientRect(),
      [wx0, wy1] = toW(0, 0),
      [wx1, wy0] = toW(r.width, r.height);
    let drawn = 0;

    for (const t of G.texts) {
      const hs = t.h * Math.hypot(t.vx, t.vy) * view.s;
      if (hs < 4) continue;

      if (
        t.x < wx0 - t.h * 40 ||
        t.x > wx1 + t.h * 2 ||
        t.y < wy0 - t.h * 20 ||
        t.y > wy1 + t.h * 2
      )
        continue;

      if (++drawn > 3000) break;

      const lines = t.s.split('\n');
      ctx.save();
      ctx.transform(t.ux, t.uy, t.vx, t.vy, t.x, t.y);
      ctx.scale(t.h, -t.h);
      ctx.font =
        '100px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
      ctx.fillStyle = t.color === '#000' ? '#fff' : t.color;
      ctx.textAlign = ['left', 'center', 'right'][t.al] || 'left';
      ctx.textBaseline =
        t.vl === 3 ? 'top' : t.vl === 2 ? 'middle' : 'alphabetic';
      ctx.scale(0.01, 0.01);
      lines.forEach((l, k) =>
        ctx.fillText(
          l,
          0,
          (k * 1.6 - (t.vl === 3 ? 0 : (lines.length - 1) * 1.6)) * 100,
        ),
      );
      ctx.restore();
    }

    // 측정
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mark = (x, y, c) => {
      const [a, b] = toS(x, y);
      ctx.strokeStyle = c;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(a - 7, b);
      ctx.lineTo(a + 7, b);
      ctx.moveTo(a, b - 7);
      ctx.lineTo(a, b + 7);
      ctx.stroke();
    };

    const seg = (m) => {
      const { a: A, b: B } = m,
        label = fmt(m.len),
        color = m === picked ? '#2f80f7' : '#ff6a00';
      const [a, b] = toS(A[0], A[1]),
        [c, d] = toS(B[0], B[1]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, d);
      ctx.stroke();
      mark(A[0], A[1], color);
      mark(B[0], B[1], color);

      ctx.font = '600 14px -apple-system,"Noto Sans KR",sans-serif';
      const w = ctx.measureText(label).width + 14,
        mx = (a + c) / 2,
        my = (b + d) / 2 - 18;
      m.box = [mx - w / 2, my - 12, w, 24]; // 숫자를 눌러도 선택되게
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect
        ? ctx.roundRect(mx - w / 2, my - 12, w, 24, 12)
        : ctx.rect(mx - w / 2, my - 12, w, 24);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, mx, my);
    };

    for (const l of lines) {
      const [a, b] = toS(l.a[0], l.a[1]),
        [c, d] = toS(l.b[0], l.b[1]);
      ctx.strokeStyle = l.color;
      ctx.lineWidth = LINE_WIDTH;
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, d);
      ctx.stroke();

      if (tool === 'select' && l !== picked) {
        // 고를 수 있는 선임을 끝점 표시로 알린다
        ctx.fillStyle = l.color;
        for (const [x, y] of [
          [a, b],
          [c, d],
        ])
          ctx.fillRect(x - 3, y - 3, 6, 6);
      }

      if (l === picked) {
        // 채운 점은 고정점, 빈 점은 길이를 바꿀 때 움직이는 점
        ctx.strokeStyle = '#4da3ff';
        ctx.lineWidth = 2;
        ctx.fillStyle = '#4da3ff';
        ctx.beginPath();
        ctx.arc(a, b, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#16181d';
        ctx.beginPath();
        ctx.arc(c, d, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    results.forEach(seg);

    if (pts.length === 1 && orthoOn) {
      const [a, b] = toS(pts[0][0], pts[0][1]),
        r2 = cv.getBoundingClientRect();
      ctx.strokeStyle = 'rgba(255,106,0,.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, b);
      ctx.lineTo(r2.width, b);
      ctx.moveTo(a, 0);
      ctx.lineTo(a, r2.height);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (pts.length === 1) {
      mark(pts[0][0], pts[0][1], '#ff6a00');

      if (hover) {
        const [a, b] = toS(pts[0][0], pts[0][1]),
          [c, d] = toS(hover[0], hover[1]);
        ctx.strokeStyle = 'rgba(255,106,0,.7)';
        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(a, b);
        ctx.lineTo(c, d);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    if (hover && hover[2] != null) {
      const [a, b] = toS(hover[0], hover[1]),
        t = hover[2];
      ctx.strokeStyle = '#30d158';
      ctx.lineWidth = 2.2;
      ctx.beginPath();

      if (t === 0) ctx.rect(a - 7, b - 7, 14, 14);
      else if (t === 1) {
        ctx.moveTo(a, b - 8);
        ctx.lineTo(a + 8, b + 6);
        ctx.lineTo(a - 8, b + 6);
        ctx.closePath();
      } else if (t === 2) ctx.arc(a, b, 8, 0, Math.PI * 2);
      else if (t === 3) {
        ctx.moveTo(a - 7, b - 7);
        ctx.lineTo(a + 7, b + 7);
        ctx.moveTo(a + 7, b - 7);
        ctx.lineTo(a - 7, b + 7);
      } else if (t === 4) {
        ctx.moveTo(a - 8, b + 7);
        ctx.lineTo(a + 8, b + 7);
        ctx.moveTo(a - 8, b + 7);
        ctx.lineTo(a - 8, b - 8);
        ctx.moveTo(a - 8, b);
        ctx.lineTo(a, b);
        ctx.lineTo(a, b + 7);
      } else if (t === 5) {
        ctx.moveTo(a - 7, b - 7);
        ctx.lineTo(a + 7, b - 7);
        ctx.lineTo(a - 7, b + 7);
        ctx.lineTo(a + 7, b + 7);
        ctx.closePath();
      } else {
        ctx.moveTo(a - 8, b);
        ctx.lineTo(a + 8, b);
        ctx.moveTo(a, b - 8);
        ctx.lineTo(a, b + 8);
      }

      if (hover[3]) {
        ctx.moveTo(a + 4, b);
        ctx.arc(a, b, 4, 0, Math.PI * 2);
      }

      ctx.stroke();
      ctx.font = '600 12px -apple-system,"Noto Sans KR",sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#16181d';
      const lb = snapLabel(hover);
      ctx.strokeText(lb, a + 12, b - 12);
      ctx.fillStyle = '#30d158';
      ctx.fillText(lb, a + 12, b - 12);
    }
  }

  function fmt(v) {
    const u = (UNITS[G && G.units] || UNITS[0])[0];
    const n = v.toLocaleString('ko-KR', {
      maximumFractionDigits: v < 10 ? 2 : v < 1000 ? 1 : 0,
    });
    return u ? n + ' ' + u : n;
  }

  // 객체 스냅: 0 끝점 1 중간점 2 중심 3 교차점 4 수직 5 근처점 (우선순위 가중치, 화면 px)
  const SNAP_NAME = [
      '끝점',
      '중간점',
      '중심',
      '교차점',
      '수직',
      '근처점',
      '직교',
    ],
    SNAP_PEN = [0, 6, 6, 0, 10, 24, 0];

  const snapLabel = (p) =>
    p && p[2] != null ? SNAP_NAME[p[2]] + (p[3] ? ' 맞춤' : '') : '자유점';

  // 화면이 좁으면 같은 터치 반경이 더 많은 격자 칸을 덮는다.
  // 탐색 한도를 넘어 스냅이 꺼지는 대신 포인터에 가까운 칸부터 찾는다.
  function snapRange(g, x, y, radius, maxCells) {
    const r = Math.min(radius, g.cell * maxCells);

    return [
      Math.floor((x - r - g.x0) / g.cell),
      Math.floor((x + r - g.x0) / g.cell),
      Math.floor((y - r - g.y0) / g.cell),
      Math.floor((y + r - g.y0) / g.cell),
    ];
  }

  function segNear(ax, ay, bx, by, wx, wy) {
    const dx = bx - ax,
      dy = by - ay,
      L2 = dx * dx + dy * dy;
    let t = L2 ? ((wx - ax) * dx + (wy - ay) * dy) / L2 : 0;
    t = Math.max(0, Math.min(1, t));
    const px = ax + dx * t,
      py = ay + dy * t;

    return {
      ax,
      ay,
      bx,
      by,
      dx,
      dy,
      L2,
      px,
      py,
      d: Math.hypot(px - wx, py - wy),
    };
  }

  const lineNear = (l, wx, wy) =>
    segNear(l.a[0], l.a[1], l.b[0], l.b[1], wx, wy);

  // 사용자 선의 끝점과 중간점도 스냅 대상
  const lineSnaps = () =>
    lines.flatMap(({ a, b }) => [
      [a[0], a[1], 0],
      [b[0], b[1], 0],
      [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 1],
    ]);

  function nearSegs(wx, wy, R) {
    const own = lines.map((l) => lineNear(l, wx, wy)).filter((q) => q.d <= R);
    const g = G.sg;
    if (!g) return own;

    const [i0, i1, j0, j1] = snapRange(g, wx, wy, R, 9);
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) return own;

    const seen = new Set(),
      out = own;

    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= j1; j++) {
        const a = g.m.get(i + ',' + j);
        if (!a) continue;

        for (const v of a) {
          if (seen.has(v)) continue;

          seen.add(v);
          const W = g.P[Math.floor(v / 65536)],
            k = (v % 65536) * 2,
            q = segNear(W[k], W[k + 1], W[k + 2], W[k + 3], wx, wy);
          if (q.d <= R) out.push(q);
        }
      }

    out.sort((p, q) => p.d - q.d);

    return out.slice(0, 120);
  }

  function orthoAt(sx, sy, touch) {
    // 직교: 첫 점에서 가로 또는 세로로만
    const [tx, ty] = toW(sx, sy),
      [fx, fy] = pts[0],
      H = Math.abs(tx - fx) >= Math.abs(ty - fy);
    const ox = H ? tx : fx,
      oy = H ? fy : ty;
    if (!G || !snapOn) return [ox, oy, 6];

    const Rpx = touch ? 34 : 20,
      R = Rpx / view.s;
    let best = null,
      bs = 1 / 0;

    const cand = (x, y, t, pr) => {
      const d = Math.hypot(x - ox, y - oy) * view.s;
      if (d > Rpx) return;
      const sc = d + SNAP_PEN[t];
      if (sc < bs) {
        bs = sc;
        best = [x, y, t, pr];
      }
    };

    // 직교선과 다른 선의 교차점
    for (const S of nearSegs(ox, oy, R)) {
      if (H) {
        if (!S.dy) continue;
        const t = (fy - S.ay) / S.dy;
        if (t >= -1e-9 && t <= 1 + 1e-9) cand(S.ax + S.dx * t, fy, 3);
      } else {
        if (!S.dx) continue;
        const t = (fx - S.ax) / S.dx;
        if (t >= -1e-9 && t <= 1 + 1e-9) cand(fx, S.ay + S.dy * t, 3);
      }
    }

    // 근처 끝점·중간점·중심에 맞춤 (직교선 위로 투영)
    const align = (x, y, t) => {
      if (Math.hypot(x - tx, y - ty) > R) return;
      const d = Math.hypot(x - tx, y - ty) * view.s + SNAP_PEN[t] + 4;
      if (d >= bs) return;
      bs = d;
      best = [
        H ? x : fx,
        H ? fy : y,
        t,
        Math.abs(H ? y - fy : x - fx) > 1e-9 ? 1 : 0,
      ];
    };

    for (const q of lineSnaps()) align(...q);

    const g = G.grid,
      [i0, i1, j0, j1] = snapRange(g, tx, ty, R, 31);

    if ((i1 - i0 + 1) * (j1 - j0 + 1) <= 4000)
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
          const a = g.m.get(i + ',' + j);
          if (!a) continue;

          for (const k of a)
            align(G.snaps[k * 3], G.snaps[k * 3 + 1], G.snaps[k * 3 + 2]);
        }

    return best || [ox, oy, 6];
  }

  function snapAt(sx, sy, touch) {
    if (orthoOn && pts.length === 1) return orthoAt(sx, sy, touch);

    const [wx, wy] = toW(sx, sy);
    if (!G || !snapOn) return [wx, wy, null];

    const Rpx = touch ? 34 : 20,
      R = Rpx / view.s;
    let best = null,
      bs = 1 / 0;

    const cand = (x, y, t) => {
      const d = Math.hypot(x - wx, y - wy) * view.s;
      if (d > Rpx) return;
      const sc = d + SNAP_PEN[t];
      if (sc < bs) {
        bs = sc;
        best = [x, y, t];
      }
    };

    for (const q of lineSnaps()) cand(...q);

    // 끝점·중간점·중심 (저장된 점)
    const g = G.grid,
      [i0, i1, j0, j1] = snapRange(g, wx, wy, R, 31);

    if ((i1 - i0 + 1) * (j1 - j0 + 1) <= 4000)
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
          const a = g.m.get(i + ',' + j);
          if (!a) continue;
          for (const k of a)
            cand(G.snaps[k * 3], G.snaps[k * 3 + 1], G.snaps[k * 3 + 2]);
        }

    const segs = nearSegs(wx, wy, R);

    // 교차점
    for (let a = 0; a < segs.length; a++) {
      const A = segs[a];

      for (let b = a + 1; b < segs.length; b++) {
        const B = segs[b];
        const den = A.dx * B.dy - A.dy * B.dx;
        if (Math.abs(den) < 1e-9 * Math.sqrt(A.L2 * B.L2)) continue;
        const t = ((B.ax - A.ax) * B.dy - (B.ay - A.ay) * B.dx) / den,
          u = ((B.ax - A.ax) * A.dy - (B.ay - A.ay) * A.dx) / den;
        if (t >= -1e-9 && t <= 1 + 1e-9 && u >= -1e-9 && u <= 1 + 1e-9)
          cand(A.ax + A.dx * t, A.ay + A.dy * t, 3);
      }
    }

    // 수직 (첫 점에서 선에 내린 수선의 발)
    if (pts.length === 1) {
      const [fx, fy] = pts[0];

      for (const S of segs) {
        if (!S.L2) continue;
        const t = ((fx - S.ax) * S.dx + (fy - S.ay) * S.dy) / S.L2;
        if (t > 0 && t < 1) cand(S.ax + S.dx * t, S.ay + S.dy * t, 4);
      }
    }

    // 근처점 (선 위의 가장 가까운 점)
    if (segs.length) cand(segs[0].px, segs[0].py, 5);

    return best || [wx, wy, null];
  }

  const lineLength = ({ a, b }) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  function showLine() {
    // 측정은 잰 값이라 고치지 않고 지우기만 한다
    const measured = results.includes(picked);
    $('cadLine').hidden = tool !== 'line' && !picked;
    $('cadWhite').hidden = $('cadRed').hidden = measured;
    $('cadLineEdit').hidden = !picked || measured;
    $('cadLineDel').hidden = !picked;
    $('cadLineUnit').textContent = (UNITS[G && G.units] || UNITS[0])[0];
    $('cadLineLen').value = picked
      ? String(Math.round(lineLength(picked) * 1000) / 1000)
      : '';

    const color = (picked && picked.color) || lineColor;
    $('cadWhite').setAttribute('aria-pressed', color === '#ffffff');
    $('cadRed').setAttribute('aria-pressed', color === '#ff0000');
  }

  function showResult() {
    const box = $('cadRes');
    showLine();

    if (picked && !results.includes(picked)) {
      const { a, b } = picked;
      box.innerHTML = `<b>${fmt(lineLength(picked))}</b><span>가로 ${fmt(Math.abs(b[0] - a[0]))} · 세로 ${fmt(Math.abs(b[1] - a[1]))} · 길이를 바꾸면 채운 점은 고정돼요</span>`;

      return;
    }

    if (tool === 'select' && !picked) {
      box.innerHTML = `<span>${
        lines.length || results.length
          ? '고치거나 지울 선, 측정을 누르세요. 겹치면 한 번 더 눌러 다음 것을 골라요'
          : '선택할 선이나 측정이 없어요'
      }</span>`;

      return;
    }

    if (tool === 'line' && !pts.length) {
      box.innerHTML =
        '<span>두 점을 차례로 누르면 선이 생겨요. 고칠 때는 선택을 누르세요</span>';

      return;
    }

    if (!results.length && !pts.length) {
      box.innerHTML = G
        ? '<span>' +
          (tool === 'measure'
            ? '두 점을 차례로 누르면 길이를 잽니다'
            : '측정을 켜면 길이를 잴 수 있습니다') +
          '</span>'
        : '';

      return;
    }

    if (pts.length === 1) {
      box.innerHTML =
        '<span>첫 점: ' +
        snapLabel(pts[0]) +
        ' · ' +
        (orthoOn
          ? '가로·세로로 두 번째 점을 누르세요'
          : '두 번째 점을 누르세요') +
        '</span>';

      return;
    }

    const m = picked || results[results.length - 1],
      u = UNITS[G.units] || UNITS[0];
    const extra =
      G.units === 4 && m.len >= 1000
        ? ` (${(m.len / 1000).toLocaleString('ko-KR', { maximumFractionDigits: 3 })} m)`
        : '';
    box.innerHTML = `<b>${fmt(m.len)}${extra}</b><span>${snapLabel(m.a)} → ${snapLabel(m.b)} · 가로 ${fmt(Math.abs(m.b[0] - m.a[0]))} · 세로 ${fmt(Math.abs(m.b[1] - m.a[1]))}${u[0] ? '' : ' · 단위 정보 없음'}</span>`;
  }

  // 입력
  const ptrs = new Map();
  let gest = null,
    downT = 0,
    moved = false,
    start = [0, 0];

  // 누른 곳에서 가까운 순서로 선과 측정을 찾는다. 같은 곳을 다시 누르면 다음 것.
  function lineAt(sx, sy, touch) {
    const [wx, wy] = toW(sx, sy),
      reach = touch ? 32 : 12;
    const dist = (l) => {
      const [x, y, w, h] = l.box || [0, 0, -1, -1];
      if (sx >= x && sx <= x + w && sy >= y && sy <= y + h) return 0;

      return lineNear(l, wx, wy).d * view.s;
    };
    const hits = [...lines, ...results]
      .map((l) => ({ l, d: dist(l) }))
      .filter((q) => q.d <= reach)
      .toSorted((p, q) => p.d - q.d);
    if (!hits.length) return null;

    // 확실히 더 가까운 것이 있으면 그것, 겹쳐서 구분이 안 되면 차례로
    const tied = hits.filter((q) => q.d - hits[0].d < 6).map((q) => q.l);

    return tied[(tied.indexOf(picked) + 1) % tied.length];
  }

  function tap(e) {
    const touch = e.pointerType !== 'mouse';

    if (tool === 'select') {
      picked = lineAt(e.offsetX, e.offsetY, touch);
      showResult();
      draw();

      return;
    }

    if (!tool) return;

    picked = null;
    const p = snapAt(e.offsetX, e.offsetY, touch);
    hover = p[2] != null ? p : null;

    if (!pts.length) {
      pts = [p];
    } else {
      const a = pts[0],
        len = Math.hypot(p[0] - a[0], p[1] - a[1]);

      if (tool === 'line') {
        // 같은 점을 두 번 누르면 방향이 없어 선을 만들 수 없다
        if (!len) return;
        picked = { a, b: p, color: lineColor };
        lines.push(picked);
        hover = null;
      } else {
        results.push({ a, b: p, len });
        if (results.length > 6) results.shift();
      }

      pts = [];
    }

    showResult();
    draw();
  }

  listen(cv, 'pointerdown', (e) => {
    // 길이를 입력하던 중이면 값만 반영하고 이 터치는 점으로 쓰지 않는다
    const typing = document.activeElement === $('cadLineLen');
    if (typing) $('cadLineLen').blur();
    cv.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (ptrs.size === 1) {
      moved = false;
      start = [e.offsetX, e.offsetY];
    } else moved = true;

    downT = typing ? 0 : Date.now();
    gest = null;

    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      gest = {
        d: Math.hypot(a[0] - b[0], a[1] - b[1]),
        cx: (a[0] + b[0]) / 2,
        cy: (a[1] + b[1]) / 2,
        s: view.s,
        tx: view.tx,
        ty: view.ty,
      };
    }
  });

  listen(cv, 'pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) {
      if (e.pointerType === 'mouse' && tool && tool !== 'select' && G) {
        hover = snapAt(e.offsetX, e.offsetY);
        draw();
      }
      return;
    }

    const prev = ptrs.get(e.pointerId);
    ptrs.set(e.pointerId, [e.offsetX, e.offsetY]);

    if (ptrs.size === 2 && gest) {
      const [a, b] = [...ptrs.values()],
        d = Math.hypot(a[0] - b[0], a[1] - b[1]),
        cx = (a[0] + b[0]) / 2,
        cy = (a[1] + b[1]) / 2,
        k = d / gest.d;
      view.s = gest.s * k;
      view.tx = cx - (gest.cx - gest.tx) * k;
      view.ty = cy - (gest.cy - gest.ty) * k;
      moved = true;
      draw();

      return;
    }

    if (ptrs.size === 1) {
      if (
        !moved &&
        Math.hypot(e.offsetX - start[0], e.offsetY - start[1]) < 7
      ) {
        if (tool && pts.length === 1) {
          hover = snapAt(e.offsetX, e.offsetY, e.pointerType !== 'mouse');
          draw();
        }
        return;
      }

      if (!moved) {
        moved = true;
        view.tx += e.offsetX - start[0];
        view.ty += e.offsetY - start[1];
      } else {
        view.tx += e.offsetX - prev[0];
        view.ty += e.offsetY - prev[1];
      }

      draw();
    }
  });

  const up = (e) => {
    if (!ptrs.has(e.pointerId)) return;

    const wasSingle = ptrs.size === 1;
    ptrs.delete(e.pointerId);
    if (ptrs.size < 2) gest = null;

    if (wasSingle && !moved && Date.now() - downT < 500 && G) tap(e);
  };

  listen(cv, 'pointerup', up);
  listen(cv, 'pointercancel', (e) => {
    ptrs.delete(e.pointerId);
    gest = null;
  });

  listen(
    cv,
    'wheel',
    (e) => {
      e.preventDefault();
      const k = Math.exp(-e.deltaY * 0.0015);
      view.tx = e.offsetX - (e.offsetX - view.tx) * k;
      view.ty = e.offsetY - (e.offsetY - view.ty) * k;
      view.s *= k;
      draw();
    },
    { passive: false },
  );

  listen($('cadFit'), 'click', () => fit());

  function removePicked() {
    lines = lines.filter((l) => l !== picked);
    results = results.filter((m) => m !== picked);
    picked = null;
  }

  // 지금 쓰는 도구로 만든 것만 지운다. 선택 중이면 고른 것 하나만
  listen($('cadClear'), 'click', () => {
    if (tool === 'select') removePicked();
    else if (tool === 'line') lines = [];
    else results = [];
    pts = [];
    picked = null;
    hover = null;
    showResult();
    draw();
  });

  function setTool(next) {
    tool = tool === next ? null : next;
    $('cadMeasure').setAttribute('aria-pressed', tool === 'measure');
    $('cadDraw').setAttribute('aria-pressed', tool === 'line');
    $('cadSelect').setAttribute('aria-pressed', tool === 'select');
    pts = [];
    picked = null;
    hover = null;
    showResult();
    draw();
  }

  listen($('cadMeasure'), 'click', () => setTool('measure'));
  listen($('cadDraw'), 'click', () => setTool('line'));
  listen($('cadSelect'), 'click', () => setTool('select'));

  for (const [id, color] of [
    ['cadWhite', '#ffffff'],
    ['cadRed', '#ff0000'],
  ])
    listen($(id), 'click', () => {
      lineColor = color;
      if (picked) picked.color = color;
      showLine();
      draw();
    });

  // 쓸 수 없는 값이면 선을 그대로 두고 false
  function applyLength() {
    if (!picked) return false;
    const next = Number($('cadLineLen').value.replaceAll(/[,\s]/g, '')),
      { a, b } = picked,
      len = lineLength(picked);

    if (!(next > 0 && next < 1e9)) {
      $('cadRes').innerHTML = '<span>길이는 0보다 큰 숫자로 넣어 주세요</span>';

      return false;
    }

    // 화면에는 반올림한 값이 보이므로 바꾸지 않았으면 그대로 둔다
    if (next !== Math.round(len * 1000) / 1000) {
      const k = next / len;
      picked.b = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, null];
    }

    showResult();
    draw();

    return true;
  }

  listen($('cadLineLen'), 'change', applyLength);
  listen($('cadLineEdit'), 'submit', (e) => {
    e.preventDefault();
    $('cadLineLen').blur();
    if (!applyLength()) return;

    // 적용은 이 선의 마무리다. 그리던 중이면 그리기도 끝낸다
    if (tool === 'line') {
      setTool(null);
      $('cadRes').innerHTML =
        '<span>선 그리기를 마쳤어요. 고칠 때는 선택을 누르세요</span>';

      return;
    }

    picked = null;
    showResult();
    draw();
  });

  listen($('cadLineDel'), 'click', () => {
    removePicked();
    showResult();
    draw();
  });

  listen($('cadOrtho'), 'click', () => {
    orthoOn = !orthoOn;
    $('cadOrtho').setAttribute('aria-pressed', orthoOn);
    hover = null;
    showResult();
    draw();
  });

  listen($('cadSnap'), 'click', () => {
    snapOn = !snapOn;
    $('cadSnap').setAttribute('aria-pressed', snapOn);
  });

  listen($('cadFile'), 'change', async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;

    const st = $('cadSt');
    st.textContent =
      '도면을 읽는 중… (' + (f.size / 1048576).toFixed(1) + 'MB)';
    await new Promise((r) => setTimeout(r, 30));

    try {
      const t0 = performance.now(),
        buf = await f.arrayBuffer(),
        head = new TextDecoder('latin1').decode(
          new Uint8Array(buf, 0, Math.min(6, buf.byteLength)),
        );

      const D =
        /^AC10\d\d/.test(head) || /\.dwg$/i.test(f.name)
          ? await readDWG(buf, st)
          : parseDXF(decode(buf));
      const next = build(D);
      if (!next.count && !next.texts.length)
        throw new Error('그릴 수 있는 도형이 없습니다');

      G = next;
      pts = [];
      results = [];
      lines = [];
      picked = null;
      hover = null;

      $('cadName').textContent = f.name;
      $('cadEmpty').hidden = true;
      $('cadTools').hidden = false;

      const u = (UNITS[G.units] || UNITS[0])[1];
      st.textContent = `도형 ${G.count.toLocaleString()}개 · 글자 ${G.texts.length.toLocaleString()}개 · 단위 ${u} · ${Math.round(performance.now() - t0)}ms`;

      viewport = null;
      resize();
      showResult();
    } catch (err) {
      st.textContent = '도면을 읽지 못했습니다: ' + (err.message || err);
    }
  });

  const observer = new ResizeObserver(resize);
  observer.observe(cv);
  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      delete window.cadDebug;
    },
    { once: true },
  );

  window.cadDebug = {
    parseDXF,
    build,
    get: () => G,
    view,
    fit,
    snapAt,
    lines: () => lines,
    picked: () => lines.indexOf(picked),
    results: () => results,
    pickedMeasure: () => results.indexOf(picked),
    setHover: (h) => {
      hover = h;
      draw();
    },
  };
}
