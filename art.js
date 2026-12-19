/* The pictures. Every character and prop is drawn here as SVG in a 200 x 200 box, feet near
   y = 190, most of them seen from the side and facing right.

   Each character is a small skeleton: nested groups (rig > body, neck > head > jaw, ear, eye; tail,
   leg, wing, trunk ...) that each turn around a joint. A joint's data-m says how it moves while the
   character makes its sound; book.js drives it from the loudness of the recording itself:
     r:A,V          turn by A degrees while sounding, plus V degrees with the loudness
     t:ax,ay,vx,vy  shift (px)          s:ax,ay,vx,vy  grow (added to 1)
     w:deg,hz       a slow sway           b:sx,sy        scale at rest (for mouths that start shut)
     h:x,y,deg,hz,ph  a stomp: lift by (x, y) and tilt by deg, then drop, hz times a second (ph: phase 0..1)
   Idle motion (blink, breathe, wag) is CSS in index.html, keyed on the class names. */
(function () {
  "use strict";
  var INK = "#3b2f4a", PINK = "#ff9db0", MOUTH = "#7a2338", TONGUE = "#ff7d8f";

  function e(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (x || "") + "/>"; }
  function r(x, y, w, h, rad, f, ex) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rad + '" fill="' + f + '"' + (ex || "") + "/>"; }
  function p(d, f, ex) { return '<path d="' + d + '" fill="' + f + '"' + (ex || "") + "/>"; }
  function ln(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function g(cls, ox, oy, inner) { return J(cls, ox, oy, "", inner); }
  // a joint: a group that turns around (ox, oy)
  function J(cls, ox, oy, m, inner) { return '<g class="' + cls + '"' + (m ? ' data-m="' + m + '"' : "") + ' style="transform-origin:' + ox + "px " + oy + 'px">' + inner + "</g>"; }
  function eye(x, y, s, m) { s = s || 6; return J("eye", x, y, m, e(x, y, s, s * 1.12, "#fff") + e(x + s * .16, y + s * .06, s * .7, s * .8, INK) + e(x + s * .42, y - s * .3, s * .26, s * .26, "#fff")); }
  function cheek(x, y, c) { return e(x, y, 7, 5, c || PINK, ' opacity=".7"'); }
  // front-view mouth: a smile that opens with the sound
  function mouth(x, y, w, round) {
    return '<g class="m-shut">' + ln("M" + (x - w) + " " + y + "q" + w + " " + (w * .9) + " " + (2 * w) + " 0", INK, 3.5) + "</g>" +
      J("m-open", x, y, "b:1,0;s:0,.25,0,.75", round ? e(x, y + w * .8, w * .8, w, MOUTH) + e(x, y + w * 1.3, w * .45, w * .35, TONGUE) :
        p("M" + (x - w) + " " + y + "h" + (2 * w) + "q0 " + (w * 1.6) + " -" + w + " " + (w * 1.6) + "q-" + w + " 0 -" + w + " -" + (w * 1.6) + "z", MOUTH) + e(x, y + w * 1.1, w * .55, w * .4, TONGUE));
  }
  // side-view lower jaw hinged at (hx, hy). The dark inside and the tongue ride on it, hidden
  // behind the muzzle until it drops.
  function jaw(hx, hy, len, th, c, m, o) {
    o = o || {}; var gap = o.gap || 11;
    return J("jaw", hx, hy, m,
      p("M" + hx + " " + hy + "h" + (len - 1) + "l-2 -" + gap + "z", MOUTH) +
      (o.teeth ? p("M" + (hx + len - 11) + " " + hy + "l2.5 -6l2.5 6zM" + (hx + len - 5) + " " + hy + "l2 -5l2 5z", "#fff") : "") +
      e(hx + len * .6, hy - 1, len * .26, 3, TONGUE) +
      p("M" + hx + " " + (hy - .5) + "h" + len + "q3 " + (th * .5) + " -3 " + th + "q-" + (len * .5) + " " + (th * .3) + " -" + (len - 3) + " -" + (th * .2) + "z", c) + (o.extra || ""));
  }
  // the same helpers, measured from a joint at (X, Y)
  function at(X, Y) {
    function m(dx, dy) { return "M" + (X + dx) + " " + (Y + dy); }
    return {
      e: function (cx, cy, rx, ry, f, x) { return e(X + cx, Y + cy, rx, ry, f, x); },
      p: function (dx, dy, d, f, x) { return p(m(dx, dy) + d, f, x); },
      ln: function (dx, dy, d, c, w) { return ln(m(dx, dy) + d, c, w); },
      J: function (cls, ox, oy, mo, inner) { return J(cls, X + ox, Y + oy, mo, inner); },
      eye: function (x, y, s, mo) { return eye(X + x, Y + y, s, mo); },
      jaw: function (hx, hy, len, th, c, mo, o) { return jaw(X + hx, Y + hy, len, th, c, mo, o); },
      scallop: function (cx, cy, rad, n, bump, f) { return scallop(X + cx, Y + cy, rad, n, bump, f); }
    };
  }
  function scallop(cx, cy, rad, n, bump, f) {           // a ring of bumps: wool, a mane, a cloud
    var s = "";
    for (var i = 0; i < n; i++) { var a = i / n * 6.283; s += e((cx + Math.cos(a) * rad).toFixed(1), (cy + Math.sin(a) * rad).toFixed(1), bump, bump, f); }
    return s;
  }
  function star(cx, cy, R, f, ex) {
    var d = "";
    for (var i = 0; i < 10; i++) { var a = -1.5708 + i * .6283, q = i % 2 ? R * .45 : R; d += (i ? "L" : "M") + (cx + Math.cos(a) * q).toFixed(1) + " " + (cy + Math.sin(a) * q).toFixed(1); }
    return p(d + "z", f, ex);
  }
  function svg(inner) { return '<svg viewBox="0 0 200 200" aria-hidden="true">' + inner + "</svg>"; }
  function rig(m, inner) { return J("rig", 100, 190, m, inner); }
  function leg(x, top, w, c, foot, cls, m, paw) {
    return J("leg " + cls, x, top, m, ln("M" + x + " " + top + "V181", c, w) + (paw ? e(x + 3, 186, w * .68, 5.5, foot) : r(x - w / 2 - 1, 177, w + 2, 13, 4, foot)));
  }
  /* A four-legged animal seen from the side. o: c coat, far (shaded far legs), legC, foot, paw,
     t torso [cx, cy, rx, ry], lw leg width, n neck [shoulder x, y, head x, y, width], and the
     drawn parts: tail, marks (on the torso), mane (on the neck), head (a function of at(head)). */
  function quad(o) {
    var t = o.t, cx = t[0], cy = t[1], rx = t[2], ry = t[3], lw = o.lw || 14, top = cy + ry * .3, xb = cx - rx * .64, xf = cx + rx * .66, n = o.n, lc = o.legC || o.c;
    return svg(rig(o.rigM || "",
      (o.tail || "") +
      leg(xb + 10, top, lw, o.far, o.foot, "lb", "", o.paw) + leg(xf + 9, top, lw, o.far, o.foot, "lf", o.legM || "", o.paw) +
      J("body", cx, cy + ry, o.bodyM || "", e(cx, cy, rx, ry, o.c) + (o.marks || "")) +
      leg(xb, top, lw, lc, o.foot, "lb", "", o.paw) + leg(xf, top, lw, lc, o.foot, "lf", "", o.paw) +
      J("neck", n[0], n[1], o.neckM || "", ln("M" + n[0] + " " + n[1] + "L" + n[2] + " " + n[3], o.neckC || o.c, n[4]) + (o.mane || "") +
        J("head", n[2], n[3], o.headM || "", o.head(at(n[2], n[3]))))));
  }

  var A = {};

  A.cow = quad({ c: "#fbf9f4", far: "#ddd7ca", foot: INK, t: [90, 132, 46, 28], lw: 14, n: [124, 118, 146, 88, 24],
    neckM: "r:-12,-4", headM: "r:-12,-6",
    tail: J("tail", 46, 120, "w:16,2.5", ln("M46 120q-14 16-8 44", "#ece7dc", 5) + e(38, 168, 6, 9, INK)),
    marks: p("M66 112q16-10 30 2q6 18-12 24q-20-2-18-26z", INK) + p("M106 140q14-8 22 4q-4 14-18 12q-8-6-4-16z", INK) + p("M48 126q8-4 12 4q-2 10-12 8z", INK) +
      e(88, 158, 14, 8, "#ffb3c1") + ln("M82 164v4M90 165v4M97 163v4", "#f58aa5", 3.5),
    mane: ln("M119 104l21 14", "#e2574c", 5) + e(133, 119, 6, 6.5, "#ffd23e") + e(133, 122, 1.6, 1.6, "#b98a10"),
    head: function (h) {
      return h.J("ear", -6, -14, "r:-18,-6", h.p(-6, -14, "q-20-10-24 4q10 12 26 4z", "#fbf9f4") + h.p(-9, -13, "q-12-5-15 3q7 6 15 1z", PINK)) +
        h.p(0, -24, "q-6-14 6-20q4 10 2 20z", "#f3e3b5") + h.e(8, -8, 22, 20, "#fbf9f4") + h.p(-4, -24, "q16-8 28 2q-2 14-14 18q-16-2-14-20z", INK) +
        h.jaw(12, 8, 27, 8, "#f6c3cd", "r:4,20") + h.e(30, 0, 16, 13, "#ffb3c1") + h.e(39, -3, 2.5, 3.5, "#d9778d") + h.e(33, -6, 1.8, 2.5, "#d9778d") +
        h.eye(12, -12, 5.5) + h.p(12, -27, "q-4-14 8-18q4 10 0 18z", "#f3e3b5");
    } });

  A.pig = quad({ c: "#ffb7c8", far: "#f296ad", foot: "#c95a78", t: [88, 136, 48, 30], lw: 15, n: [124, 128, 138, 110, 38],
    rigM: "t:0,0,0,-3", neckM: "r:-5,-8", headM: "r:-4,-10",
    tail: J("tail", 42, 124, "w:15.6,2.4", ln("M44 126q-14-4-12 6q2 8 9 3q4-6-6-8q-9 0-10 9", "#f58aa5", 4.5)),
    marks: e(88, 152, 32, 11, "#ffc9d6") + e(64, 122, 7, 5, "#ffc9d6", ' opacity=".7"'),
    head: function (h) {
      return h.e(8, -4, 27, 25, "#ffb7c8") + h.jaw(14, 10, 21, 7, "#ff9db5", "r:2,18") + h.e(20, 4, 14, 10, "#ffb7c8") +
        h.e(33, 0, 9, 12, "#ff8fa8") + h.e(34, -4, 2.2, 3.2, "#c95a78") + h.e(34, 4.5, 2.2, 3.2, "#c95a78") + cheek(138 + 12, 110 + 6, "#ff8fa8") +
        h.eye(12, -11, 5) +
        h.J("ear", -2, -22, "r:0,-16", h.p(-8, -16, "q2-24 20-24q4 16-6 28z", "#ff9db5") + h.p(-3, -18, "q2-14 12-15q2 9-4 17z", "#f58aa5"));
    } });

  A.sheep = quad({ c: "#fffaf0", far: "#3a3142", legC: "#4a3f52", foot: "#2e2735", t: [88, 128, 42, 27], lw: 10, n: [120, 118, 138, 98, 22], neckC: "#fffaf0",
    neckM: "r:-10,-4", headM: "r:-10,-4;w:1.8,2.7",
    tail: J("tail", 46, 122, "w:10.8,2.4", e(42, 122, 10, 9, "#fffaf0")),
    marks: scallop(88, 128, 36, 13, 16, "#fffaf0") + ln("M66 120q6-7 12 0M92 110q6-7 12 0M78 138q6-7 12 0M104 132q6-7 12 0M58 136q5-6 10 0", "#e3d8c0", 2.5),
    mane: e(124, 110, 14, 14, "#fffaf0") + e(132, 100, 10, 10, "#fffaf0"),
    head: function (h) {
      return h.J("ear", -2, -8, "r:-10,-10", h.e(-12, -5, 13, 6, "#4a3f52") + h.e(-13, -4, 8, 3, "#7a6a84")) + h.e(8, -4, 17, 17, "#5a4d63") +
        h.jaw(10, 8, 21, 6, "#4a3f52", "r:4,18") + h.e(22, 2, 12, 10, "#5a4d63") + h.e(31, -1, 3.2, 2.6, "#2e2735") +
        h.scallop(4, -18, 9, 6, 8, "#fffaf0") + h.e(4, -18, 10, 8, "#fffaf0") + h.eye(12, -8, 4.8);
    } });

  A.horse = quad({ c: "#c7813f", far: "#a3652c", foot: "#3a2616", t: [86, 128, 46, 26], lw: 12, n: [120, 116, 144, 72, 24],
    neckM: "r:-20,-4", headM: "r:-14,0;w:3,2.5", legM: "r:-42,0",
    tail: J("tail", 44, 114, "r:28,0;w:4.8,2.1", p("M46 110q-26 6-22 46q2 18 12 22q-4-22 4-36q6-14 10-20z", "#5b3418")),
    marks: e(86, 144, 34, 9, "#d99a5a") + r(46, 168, 14, 8, 3, "#fff3dc") + r(109, 168, 14, 8, 3, "#fff3dc"),
    mane: p("M112 118q-8-30 24-58l12 6q-22 22-22 54z", "#5b3418"),
    head: function (h) {
      return h.J("ear", 2, -18, "r:-16,0", h.p(-3, -16, "q0-18 10-22q6 12 0 24z", "#c7813f") + h.p(0, -18, "q1-10 6-13q3 7 0 14z", "#8a5226")) +
        h.e(8, -6, 18, 17, "#c7813f") + h.jaw(12, 7, 31, 7, "#b06f33", "r:6,18", { teeth: 1 }) +
        h.p(10, -17, "h18q20 2 20 15q0 10-10 10h-28z", "#c7813f") + h.e(42, -2, 9, 10, "#e9b98a") + h.e(45, -5, 2, 3, "#8a5a36") +
        h.p(14, -19, "q12 2 22 10l-4 4q-10-6-20-8z", "#fff3dc") + h.p(4, -24, "q16 0 18 14q-10-2-18-6z", "#5b3418") + h.eye(13, -8, 5);
    } });

  A.goat = quad({ c: "#f4efe6", far: "#d6cdbb", foot: "#5a4d44", t: [88, 130, 42, 26], lw: 10, n: [120, 118, 140, 92, 20],
    neckM: "r:-12,-4", headM: "r:-14,-4;w:1.8,2.7",
    tail: J("tail", 48, 114, "w:13.2,2.4", p("M50 116q-12-12-18-6q4 10 16 12z", "#e0d8c8")),
    marks: p("M60 118q16-8 26 2q-2 12-14 12q-10-2-12-14z", "#c9b79c") + e(88, 146, 28, 8, "#fff"),
    head: function (h) {
      return h.p(-2, -20, "q-18-12-14-32q12 6 22 28z", "#b8a58a") + h.J("ear", -4, -10, "r:-12,-8", h.e(-15, -8, 13, 5.5, "#e0d8c8") + h.e(-16, -7, 8, 3, PINK)) +
        h.e(8, -6, 17, 17, "#f4efe6") + h.jaw(12, 5, 23, 6, "#e0d8c8", "r:4,18", { extra: h.p(22, 10, "q4 20 10 0z", "#d6cdbb") }) +
        h.p(10, -15, "h14q14 2 14 13q0 8-8 8h-20z", "#f4efe6") + h.e(34, -3, 4, 3, "#d98a9a") + h.eye(12, -8, 4.8) + h.p(6, -22, "q-14-14-8-32q10 8 16 28z", "#c9b79c");
    } });

  A.dog = quad({ c: "#e8b77c", far: "#c9955a", foot: "#fff5e4", paw: 1, t: [88, 134, 44, 26], lw: 14, n: [122, 122, 142, 98, 26],
    rigM: "t:0,0,5,-6", neckM: "r:-6,-10", headM: "r:-6,-10",
    tail: J("tail", 48, 122, "w:14.4,2.5", p("M50 126q-24-10-18-42q12 4 16 20q6 10 8 18z", "#d9a066") + p("M32 84q-2 12 4 20q4-10 2-18z", "#fff5e4")),
    marks: e(90, 150, 28, 8, "#fff5e4") + p("M62 116q14-10 30-2q-2 12-16 14q-12-2-14-12z", "#b97a45"),
    mane: ln("M118 108l22 14", "#e2574c", 6) + e(133, 121, 5, 5.5, "#ffd23e"),
    head: function (h) {
      return h.e(8, -8, 21, 20, "#e8b77c") + h.p(-8, -22, "q14-10 28-2q0 14-12 18q-14-2-16-16z", "#b97a45") +
        h.jaw(12, 6, 25, 8, "#f3d9b5", "r:2,24", { teeth: 1 }) + h.e(28, 0, 16, 12, "#fff5e4") + h.e(42, -5, 5.5, 4.5, INK) + h.e(43.5, -6.5, 1.6, 1.2, "#8a7f95") +
        h.eye(14, -12, 5.2) +
        h.J("ear", 0, -22, "r:0,24", h.p(-4, -24, "q-16 2-16 24q0 14 10 14q10-4 12-26z", "#8a5a36"));
    } });

  A.lion = quad({ c: "#f2b84a", far: "#d1962f", foot: "#f7d58c", paw: 1, t: [86, 134, 46, 25], lw: 15, n: [122, 122, 140, 100, 28],
    neckM: "r:-12,-4", headM: "r:-12,-8;w:1.8,3",
    tail: J("tail", 44, 124, "r:24,0;w:8.4,2", ln("M46 126q-20 4-22 30q0 12 8 16", "#e8a83a", 6) + e(33, 174, 7, 9, "#9a5a22")),
    marks: e(88, 148, 30, 8, "#f7d58c"),
    mane: e(126, 118, 17, 20, "#9a5a22"),
    head: function (h) {
      return h.J("mane", 6, -6, "w:2.4,2.9", h.scallop(4, -6, 25, 12, 13, "#9a5a22") + h.scallop(5, -6, 17, 10, 11, "#b66f2a")) +
        h.J("ear", 0, -24, "r:-10,0", h.e(0, -25, 7, 7, "#f2b84a") + h.e(0, -25, 3.5, 3.5, "#d98a3a")) + h.e(10, -8, 21, 20, "#f2b84a") +
        h.jaw(14, 6, 25, 9, "#f7d58c", "r:6,28", { teeth: 1 }) + h.e(28, 0, 15, 12, "#fbe6b0") + h.p(36, -9, "h9l-4.5 7z", "#7a4a2a") +
        h.e(26, 0, 1.2, 1.2, "#b66f2a") + h.e(31, 3, 1.2, 1.2, "#b66f2a") + h.eye(15, -12, 5.2) + h.ln(9, -20, "q6-4 12 0", "#b66f2a", 2.5);
    } });

  A.polarbear = quad({ c: "#ffffff", far: "#dfe9f2", foot: "#d3e1ee", paw: 1, t: [86, 130, 50, 30], lw: 21, n: [124, 120, 142, 98, 36],
    neckM: "r:-12,-4", headM: "r:-12,-8;w:1.2,2.7",
    tail: e(38, 124, 8, 7, "#f1f7fc"),
    marks: e(86, 148, 38, 11, "#e6f0f8") + ln("M58 118q4-5 8 0M74 110q4-5 8 0M96 108q4-5 8 0", "#dbe8f2", 2.5),
    mane: ln("M116 104l30 20", "#3aa0e0", 9) + J("scarf", 124, 112, "w:7.2,2", p("M118 110l13 7l-9 28l-13-6z", "#3aa0e0") + ln("M114 132l11 5M116 124l11 5", "#fff", 2.5)),
    head: function (h) {
      return h.J("ear", 0, -24, "r:-10,0", h.e(0, -25, 8, 8, "#fff") + h.e(0, -25, 4, 4, "#d3e1ee")) + h.e(10, -8, 23, 21, "#fff") +
        h.jaw(14, 6, 27, 9, "#e6f0f8", "r:6,26", { teeth: 1 }) + h.p(12, -13, "h16q18 2 18 13q0 8-8 8h-26z", "#f6fafd") + h.e(43, -6, 6, 5, INK) + h.e(44.5, -7.5, 1.8, 1.3, "#8a7f95") +
        h.eye(15, -12, 4.8) + cheek(142 + 12, 98 + 0, "#ffc9d6");
    } });

  A.reindeer = quad({ c: "#b97a45", far: "#925d2c", foot: "#4a3524", t: [86, 128, 44, 25], lw: 10, n: [118, 116, 142, 80, 20],
    neckM: "r:-8,0;w:2.4,2.2", headM: "r:-6,0;w:3,2.4", legM: "r:-40,0",
    tail: J("tail", 46, 114, "w:12,2.4", e(43, 112, 8, 10, "#fff5e4")),
    marks: e(86, 142, 30, 8, "#e9c39a") + e(66, 118, 3, 3, "#e9c39a") + e(78, 112, 3, 3, "#e9c39a") + e(92, 114, 3, 3, "#e9c39a"),
    mane: e(124, 112, 10, 15, "#e9c39a") + ln("M112 100l24 14", "#e2372f", 6) + J("bell", 118, 106, "w:19.2,2.7", e(116, 113, 5.5, 5.5, "#ffd23e") + ln("M112.5 114.500h7", "#b98a10", 2)) + J("bell", 130, 113, "w:19.2,2.6", e(129, 120, 5.5, 5.5, "#ffd23e") + ln("M125.5 121.500h7", "#b98a10", 2)),
    head: function (h) {
      return h.J("antler", 2, -18, "w:1.8,2.2", h.ln(8, -18, "q-4-18 6-34m-5 14l-14-8m12 20l-14 0m21-26l12-8", "#5f3f24", 4) + h.ln(0, -18, "q-10-18-4-36m-4 14l-14-6m13 20l-14 4m19-28l8-12", "#7a5230", 5)) +
        h.J("ear", -4, -12, "r:-12,0", h.e(-15, -12, 12, 5.5, "#b97a45") + h.e(-16, -11, 7, 3, "#e9c39a")) + h.e(8, -6, 17, 16, "#b97a45") +
        h.jaw(12, 5, 24, 6, "#a86a38", "r:2,10") + h.p(10, -15, "h14q16 2 16 13q0 8-8 8h-22z", "#b97a45") + h.e(33, -1, 9, 8, "#e9c39a") +
        h.J("nose", 42, -4, "s:0,0,.4,.4", h.e(42, -4, 7, 6.5, "#e2372f") + h.e(44, -6, 2.2, 1.8, "#ff9a94")) + h.eye(13, -8, 5);
    } });

  A.elephant = (function () {
    var c = "#aebdd0", d = "#9fb0c4", far = "#8b9db3", nail = "#f1f4f8";
    function eleg(x, col) { return ln("M" + x + " 136V180", col, 24) + e(x - 7, 187, 3, 2.5, nail) + e(x, 188.5, 3, 2.5, nail) + e(x + 7, 187, 3, 2.5, nail); }
    return svg(rig("",
      J("tail", 36, 110, "w:9.6,2", ln("M38 110q-10 16-6 38", d, 4) + e(32, 152, 4, 6, "#6f8196")) +
      eleg(66, far) + eleg(118, far) +
      J("body", 84, 156, "", e(84, 118, 52, 38, c) + ln("M60 96q8 6 6 16M52 120q6 4 4 12", d, 3)) + eleg(52, c) + eleg(104, c) +
      J("head", 124, 100, "r:-10,-3",
        jaw(134, 118, 22, 7, far, "r:6,16") + e(138, 96, 30, 30, c) + p("M152 114q10 16 28 10q-10 14-30 4z", "#fff8e8") +
        J("trunk", 160, 104, "r:-90,-6", ln("M160 102q10 16 8 36", c, 17) + ln("M155 114h14M159 126h13", d, 2.5) +
          J("trunk", 168, 138, "r:-50,-6", ln("M168 138q0 12-4 22", c, 14) + ln("M162 148h12", d, 2.5) +
            J("trunk", 164, 160, "r:-36,-12", ln("M164 160q-2 10 6 12", c, 12) + e(171, 173, 4, 3, "#f7b9c4")))) +
        e(146, 104, 7, 5, PINK, ' opacity=".6"') + eye(144, 88, 5.2) + ln("M138 80q6-5 12 0", d, 2.5) +
        J("ear", 128, 76, "w:5.4,2.2", p("M132 72q-36-12-40 22q-2 32 22 36q22-8 22-36z", d) + p("M124 80q-24-6-26 16q0 20 14 24q14-6 14-24z", "#f7b9c4")))));
  })();

  // sitting on its haunches, seen from the side
  A.wolf = (function () {
    var c = "#9aa3b0", d = "#7b8594", lt = "#f1f3f6", h = at(128, 82);
    return svg(rig("",
      J("tail", 56, 174, "w:6,1.5", p("M62 168q-30 8-48-6q-4-12 8-12q14 10 38 6z", d) + p("M14 162q-4-12 8-12q4 6 4 12z", lt)) +
      ln("M134 128V180", d, 12) + e(137, 186, 9, 5, "#dfe3ea") +
      J("body", 90, 188, "", e(76, 154, 34, 30, c) + p("M48 154q2-46 62-54l24 12q6 32-8 56q-28 12-68 2z", c) + p("M116 106q20 16 12 50q-14-8-18-26z", lt) + ln("M70 128q6 4 5 12M84 118q6 4 5 12", d, 3)) +
      e(94, 184, 20, 7, c) + ln("M104 183v4M110 182v4", d, 2) + ln("M121 126V180", c, 13) + e(124, 186, 10, 5, lt) +
      J("neck", 118, 114, "r:-12,0", ln("M118 114L128 84", c, 28) + p("M112 100q12 18 26 14q-2-12-10-20z", lt) +
        J("head", 128, 82, "r:-60,0;w:1.2,2.4",
          h.p(4, -18, "q4-22 12-24q6 12 2 26z", d) +
          h.J("ear", 0, -20, "r:-26,0", h.p(-8, -14, "q2-28 12-32q10 14 8 32z", c) + h.p(-3, -18, "q2-16 7-19q5 9 4 19z", d)) +
          h.e(8, -8, 20, 18, c) + h.jaw(14, 5, 29, 7, lt, "r:8,12", { teeth: 1 }) +
          h.p(12, -15, "q22 0 36 9q4 9-4 11h-34z", c) + h.p(14, -2, "h30q4 0 2-5q-16 2-32 1z", lt) + h.p(-8, -2, "q8 16 26 12q-6-12-14-16z", lt) +
          h.e(47, -4, 5, 4.5, INK) + h.eye(15, -12, 4.8, "s:0,-.85,0,0") + h.ln(9, -19, "q6-4 13 0", d, 2.5)))));
  })();

  A.cat = (function () {
    var c = "#f8ad55", d = "#d97f22", lt = "#fff5e4", h = at(118, 98);
    return svg(rig("",
      J("tail", 58, 176, "w:12,1.3", ln("M60 176q-32 0-32-30q0-16 12-16", c, 9) + ln("M30 134q4-6 10-4", d, 9)) +
      ln("M128 134V180", d, 10) + e(131, 186, 8, 5, "#f0e2c8") +
      J("body", 90, 188, "", e(80, 156, 30, 28, c) + p("M54 156q4-40 52-46l20 10q6 28-4 50q-26 12-68 2z", c) + p("M110 116q18 14 10 44q-12-8-14-24z", lt) +
        ln("M64 136q7 6 5 15M78 124q7 6 5 15M92 118q7 6 5 15", d, 4)) +
      e(96, 185, 15, 6, c) + ln("M117 132V180", c, 11) + e(120, 186, 9, 5, lt) +
      J("neck", 112, 120, "r:-8,0", ln("M112 120L118 100", c, 26) +
        J("head", 118, 98, "r:-22,-6",
          h.p(10, -18, "q4-18 10-20q6 10 4 22z", d) +
          h.J("ear", -2, -20, "r:-10,0", h.p(-10, -14, "q0-24 6-28q12 8 16 24z", c) + h.p(-5, -17, "q0-14 4-17q7 5 9 15z", PINK)) +
          h.e(8, -6, 23, 20, c) + h.ln(4, -25, "v8m-8-6l2 8m14-10l-2 8", d, 3.5) +
          h.jaw(14, 6, 15, 5, lt, "r:4,22", { gap: 8 }) + h.e(22, 2, 11, 8.5, lt) + h.p(29, -5, "h7l-3.5 4.500z", "#e8627a") +
          h.ln(24, 2, "l22-5m-22 7l23 1m-23 1l21 7", "#fff", 1.8) + cheek(118 + 10, 98 + 2) + h.eye(15, -9, 5.4, "s:0,-.55,0,0")))));
  })();

  A.rooster = (function () {
    var c = "#fffaf0", sh = "#f0d9b0", h = at(124, 84);
    return svg(rig("r:-6,0",
      ln("M104 156v24m-9 6l9-6l10 6m-10-6v9", "#d9820f", 4) +
      J("tail", 62, 124, "r:10,0;w:3.6,2.2", p("M66 120q-22-26-12-56q18 14 20 42z", "#1f5f8f") + p("M66 126q-36-10-42-48q24 6 36 26z", "#2f7d6b") + p("M64 130q-46 0-52-32q26 0 42 16z", "#e2574c") + p("M64 134q-40 12-54-10q28-6 46-2z", "#ffb23e")) +
      J("body", 94, 162, "", e(94, 132, 36, 28, c) + e(110, 138, 20, 20, "#fff") + ln("M106 134q4 4 8 0M112 144q4 4 8 0M100 146q4 4 8 0", sh, 2.5)) +
      ln("M88 158v22m-9 6l9-6l10 6m-10-6v9", "#f39a1f", 4.5) +
      J("wing", 112, 124, "r:30,12", p("M114 120q-10 26-42 24q-8-14 6-24q14-8 36 0z", sh) + ln("M80 136q10 4 22-2M84 128q8 2 18-2", "#d9b98a", 2.5)) +
      J("neck", 112, 116, "r:-16,-4", ln("M112 116L124 86", c, 24) + p("M98 112q10-14 16-30l16 6q-4 20-10 34z", "#ffd98a") + ln("M108 100l4 8M116 96l3 8", "#f0b860", 2.5) +
        J("head", 124, 84, "r:-30,-4",
          h.p(-8, -18, "q-2-12 6-14q2 6 4 8q0-13 9-14q4 6 2 13q8-8 13-2q2 9-6 15z", "#e2372f") + h.e(6, -8, 15, 14, c) +
          h.jaw(14, -3, 17, 5, "#e08a10", "r:8,24", { gap: 5 }) + h.J("bill", 14, -6, "r:-6,-10", h.p(14, -12, "q16 0 21 7v3h-21z", "#f39a1f")) +
          h.J("wattle", 12, 2, "w:10.8,2.5", h.p(8, -1, "q-4 18 5 20q8-3 5-20z", "#e2372f")) + h.e(1, -3, 5, 4, "#f08a80") + h.eye(9, -10, 4.2)))));
  })();

  A.duck = (function () {
    var c = "#ffdf5a", d = "#ffc928", h = at(126, 96);
    return svg(rig("t:0,0,0,-3",
      J("foot", 104, 170, "", ln("M104 166v14", "#e08a10", 5) + p("M92 190q12-14 28 0z", "#e08a10")) +
      J("tail", 54, 128, "w:15.6,2.6", p("M58 134q-20-10-26-30q22 0 36 18z", d)) +
      J("body", 90, 166, "", e(90, 138, 42, 28, c) + e(98, 148, 28, 14, "#ffeb94")) +
      J("foot", 86, 170, "", ln("M86 166v14", "#f39a1f", 5) + p("M72 190q14-14 30 0z", "#f39a1f")) +
      J("wing", 108, 128, "r:14,10", p("M110 126q-10 24-44 20q-6-14 8-22q14-6 36 2z", d) + ln("M76 138q10 4 22-2M80 130q8 2 18-2", "#f0b400", 2.5)) +
      J("neck", 116, 126, "r:-4,-6", ln("M116 126L126 98", c, 24) +
        J("head", 126, 96, "r:-6,-8",
          h.p(0, -24, "q2-11 11-11q-3 7 0 13z", d) + h.e(6, -8, 19, 18, c) +
          h.jaw(18, 0, 25, 5, "#f08a17", "r:0,20", { gap: 6 }) + h.J("bill", 18, -3, "r:0,-10", h.p(18, -10, "q20-2 28 4q3 6-4 7h-24z", "#ff9d2e") + h.e(31, -6, 1.6, 1, "#d9740f")) +
          cheek(126 + 5, 96 - 1, "#ffb46b") + h.eye(10, -11, 5)))));
  })();

  A.bird = (function () {
    var c = "#4cb3f0", d = "#2f8fd6", h = at(112, 112);
    return svg(rig("t:0,0,0,-2",
      ln("M104 160v20m-8 5l8-5l9 5", "#d9820f", 3.5) +
      J("tail", 64, 138, "r:8,14", p("M68 134l-42 18l6 10l42-14z", d) + p("M68 140l-36 26l10 4l32-22z", "#2a7fc0")) +
      J("body", 94, 166, "s:0,0,.03,.05", e(94, 134, 38, 32, c) + e(108, 142, 22, 22, "#ffb46b") + e(106, 152, 16, 12, "#fff3c9")) +
      ln("M90 162v18m-8 5l8-5l9 5", "#f39a1f", 4) +
      J("wing", 112, 124, "r:10,22", p("M114 120q-8 30-46 28q-6-16 10-26q14-6 36-2z", d) + ln("M78 138q10 4 24-2M82 130q8 2 20-2", "#2577b8", 2.5)) +
      J("head", 112, 112, "r:-26,-6",
        h.e(8, -8, 22, 21, c) + h.p(-6, -24, "q10-10 24-6q-10 2-16 12z", d) + h.e(14, -1, 9, 7, "#eaf6ff") +
        h.jaw(24, -4, 15, 4, "#e08a10", "r:8,26", { gap: 5 }) + h.J("bill", 24, -7, "r:-6,-12", h.p(24, -12, "q13 0 17 6v2.500h-17z", "#ffb23e")) + h.eye(14, -12, 5.6))));
  })();

  /* The bird book's birds, all from one builder, the songbird above made general. o: c body, d wings
     and tail, belly (and belly2, a second patch), bars (stripes on the belly), beak colour, beak
     (short | long | hook | chisel), bl beak length, legs colour, tail (song | long | wedge | up | fan |
     none), fan [colours] and eyes (for the peacock), head extras: cap, crest, comb, wattle, ring
     (eye ring colour), collar, mask; peck: the head knocks with each sound (the woodpecker);
     tree: drawn clinging to a trunk. */
  function perch(o) {
    var c = o.c, d = o.d, h = at(112, 112), bl = o.bl || 15, beak = o.beak || "short", bc = o.bc || "#ffb23e", bd = o.bd || "#e08a10";
    var tail = "";
    if (o.tail === "long") tail = J("tail", 64, 138, "r:8,14", p("M68 132l-56 10l2 10l56-8z", d) + p("M68 140l-52 18l5 9l50-16z", o.d2 || d));
    else if (o.tail === "wedge") tail = J("tail", 64, 138, "r:6,10", p("M70 128l-40 6l-4 14l44 2z", d) + (o.tip ? p("M34 134l-8 14l10 0z", o.tip) : ""));
    else if (o.tail === "up") tail = J("tail", 64, 128, "r:-8,-10;w:3,1.6", p("M70 132q-26-14-24-44q18 10 30 34z", d) + p("M72 136q-30-4-36-30q22 4 34 22z", o.d2 || d));
    else if (o.tail === "fan") {                         // a fan of feathers standing up behind the body; it spreads while calling
      var f = "", n = 13, cols = o.fan;
      for (var i = 0; i < n; i++) {
        var a = -160 + i * (140 / (n - 1)), rad = a * Math.PI / 180, x2 = 78 + Math.cos(rad) * 92, y2 = 130 + Math.sin(rad) * 92;
        f += '<path d="M78 130L' + (78 + Math.cos(rad - .09) * 92).toFixed(1) + " " + (130 + Math.sin(rad - .09) * 92).toFixed(1) + "Q" + (x2 + Math.cos(rad) * 10).toFixed(1) + " " + (y2 + Math.sin(rad) * 10).toFixed(1) + " " +
             (78 + Math.cos(rad + .09) * 92).toFixed(1) + " " + (130 + Math.sin(rad + .09) * 92).toFixed(1) + 'Z" fill="' + cols[i % cols.length] + '"/>';
        if (o.eyes) f += e(x2.toFixed(1), y2.toFixed(1), 7, 8, "#2a9d8f") + e(x2.toFixed(1), y2.toFixed(1), 4.5, 5, "#1d3f9e") + e(x2.toFixed(1), (y2 - 1).toFixed(1), 2, 2, "#ffd23e");
      }
      tail = J("tail fan", 78, 130, "s:0,0,.12,.12;w:2,.8", f);
    }
    else if (o.tail !== "none") tail = J("tail", 64, 138, "r:8,14", p("M68 134l-42 18l6 10l42-14z", d) + p("M68 140l-36 26l10 4l32-22z", o.d2 || d));
    var bars = o.bars ? ln("M92 138q10 3 20 0M90 146q12 3 24 0M92 154q10 3 20 0M96 162q6 2 12 0", o.bars, 2.5) : "";
    var upper, lower = bl;
    if (beak === "long") upper = h.p(24, -13, "q" + (bl * .9) + " 1 " + (bl * 1.25) + " 7v2.5h-" + (bl * 1.25) + "z", bc), lower = bl * 1.2;
    else if (beak === "chisel") upper = h.p(24, -11, "l" + (bl * 1.4) + " 4l0 2h-" + (bl * 1.4) + "z", bc), lower = bl * 1.3;
    else if (beak === "hook") upper = h.p(22, -16, "q" + (bl * 1.1) + " -4 " + (bl * 1.1) + " 12q-2 6-6 4q1-6-4-7h-" + (bl * .85) + "z", bc), lower = bl * .6;
    else upper = h.p(24, -12, "q" + (bl * .9) + " 0 " + (bl * 1.1) + " 6v2.5h-" + (bl * 1.1) + "z", bc);
    var head =
      (o.crest ? h.J("crest", 6, -28, "r:-10,-10", o.crest(h)) : "") +
      (o.comb ? h.p(-4, -26, "q-2-12 6-14q2 6 4 8q0-12 9-13q4 6 2 12q7-6 11-1q1 8-6 12z", "#e2372f") : "") +
      h.e(8, -8, o.hs || 22, (o.hs || 22) - 1, o.hc || c) +
      (o.cap ? h.p(-10, -16, "q10-16 32-12q-10 2-16 10q-8 0-16 2z", o.cap) : h.p(-6, -24, "q10-10 24-6q-10 2-16 12z", o.hd || d)) +
      (o.mask ? h.e(10, -10, 12, 7, o.mask) : "") + (o.face ? h.e(14, -1, 9, 7, o.face) : "") +
      (o.collar ? h.p(-12, 6, "q16 8 32 0v5q-16 8-32 0z", o.collar) : "") +
      h.jaw(24, -4, lower, 4, bd, "r:8,26", { gap: 5 }) + h.J("bill", 24, -7, "r:-6,-12", upper) +
      (o.wattle ? h.J("wattle", 20, 4, "w:10,2.2", h.p(18, 2, "q-4 16 5 18q8-3 4-18z", o.wattle)) : "") +
      (o.ring ? h.e(14, -12, 8, 8, o.ring) : "") + h.eye(14, -12, o.es || 5.6);
    var headJ = o.peck ? J("peck bill", 112, 120, "r:4,22", J("head", 112, 112, "", head)) : J("head", 112, 112, "r:-26,-6", head);
    var legs = o.tree ? "" : ln("M104 160v20m-8 5l8-5l9 5", o.legs || "#d9820f", 3.5);
    var legs2 = o.tree ? ln("M104 152l12 8m-4-4l6 0M90 156l12 8m-4-4l6 0", o.legs || "#5a5f6a", 4) : ln("M90 162v18m-8 5l8-5l9 5", o.legs || "#f39a1f", 4);
    var trunk = o.tree ? r(118, 0, 40, 200, 6, "#8a5a36") + ln("M128 20v40M140 80v50M130 150v36", "#6e4528", 3) + e(138, 104, 6, 8, "#5a3a22") : "";
    return svg(trunk + (o.tail === "fan" ? tail : "") + rig("t:0,0,0,-2",
      legs + (o.tail !== "fan" ? tail : "") +
      J("body", 94, 166, "s:0,0,.03,.05", e(94, 134, o.bw || 38, o.bh || 32, c) + (o.belly ? e(108, 142, 22, 22, o.belly) : "") + (o.belly2 ? e(106, 152, 16, 12, o.belly2) : "") + bars + (o.back || "")) +
      legs2 +
      J("wing", 112, 124, o.wingM || "r:10,22", p("M114 120q-8 30-46 28q-6-16 10-26q14-6 36-2z", o.wc || d) + (o.wtip ? p("M70 146q-8-2-12-8l14-6z", o.wtip) : "") + ln("M78 138q10 4 24-2M82 130q8 2 20-2", o.wl || "rgba(0,0,0,.18)", 2.5)) +
      headJ));
  }
  var SONG_TAIL = null;
  A.robin = perch({ c: "#8f6a4c", d: "#6e4f37", belly: "#f07a2e", belly2: "#f6e6d0", hc: "#8f6a4c", face: "#f07a2e", bc: "#4a3a30", bd: "#3a2c24", bl: 11, legs: "#c9a27a" });
  A.crow = perch({ c: "#34303d", d: "#211e28", hc: "#34303d", bc: "#1b1820", bd: "#121016", beak: "long", bl: 18, tail: "wedge", legs: "#2a2630", wl: "rgba(255,255,255,.14)", es: 5 });
  A.dove = perch({ c: "#c4bfd0", d: "#a39fb4", belly: "#e8d7e3", hc: "#c4bfd0", collar: "#3b3548", bc: "#c9737f", bd: "#a85663", bl: 9, legs: "#d98a96", wtip: "#6b6680", es: 5 });
  A.cuckoo = perch({ c: "#8b94a6", d: "#6c7588", belly: "#f4f1ea", bars: "#6c7588", hc: "#8b94a6", ring: "#ffd23e", bc: "#4a4a52", bd: "#2f2f36", bl: 12, tail: "long", d2: "#56607a", legs: "#ffc93e" });
  A.woodpecker = perch({ c: "#2b2a33", d: "#1c1b22", belly: "#f4f1ea", hc: "#f4f1ea", cap: "#e2372f", mask: "#2b2a33", beak: "chisel", bl: 16, bc: "#4a4a52", bd: "#2f2f36", tail: "wedge", tree: 1, peck: 1,
    wl: "#f4f1ea", back: e(88, 124, 10, 6, "#f4f1ea") + e(78, 136, 8, 5, "#f4f1ea"), es: 5 });
  A.gull = perch({ c: "#fbfbfb", d: "#a9b6c4", hc: "#fbfbfb", wtip: "#2b2a33", beak: "long", bl: 16, bc: "#ffd23e", bd: "#f2b200", tail: "wedge", tip: "#2b2a33", legs: "#f4a3a3", ring: "#ffd23e", es: 4.8,
    wl: "rgba(0,0,0,.1)" });
  A.parrot = perch({ c: "#e2372f", d: "#2f6fd6", wc: "#ffd23e", d2: "#2f6fd6", hc: "#e2372f", face: "#fff3ee", beak: "hook", bl: 18, bc: "#f6efe2", bd: "#2b2a33", tail: "long", legs: "#7a6f68", wtip: "#2f6fd6" });
  A.peacock = perch({ c: "#2457c6", d: "#2a9d8f", hc: "#2457c6", d2: "#2a9d8f", tail: "fan", fan: ["#2a9d8f", "#3bb58f", "#249a7d"], eyes: 1, bc: "#c9c2b0", bd: "#a39c8a", bl: 11, legs: "#9c8f80",
    face: "#fff", crest: function (h) { return h.ln(6, -26, "v-14m0 14l-8-12m8 12l8-12", "#2457c6", 2.5) + h.e(6, -42, 3.5, 3.5, "#2a9d8f") + h.e(-2, -39, 3, 3, "#2a9d8f") + h.e(14, -39, 3, 3, "#2a9d8f"); } });
  A.hen = perch({ c: "#b5662f", d: "#8e4c1f", belly: "#c97a3d", hc: "#b5662f", comb: 1, wattle: "#e2372f", bc: "#ffb23e", bd: "#e08a10", bl: 11, tail: "up", d2: "#6e3a17", legs: "#ffb23e", bw: 42, bh: 34 });
  A.chick = perch({ c: "#ffe066", d: "#ffd23e", hc: "#ffe066", hd: "#ffd23e", bc: "#ff9d2e", bd: "#e07a10", bl: 9, tail: "none", legs: "#ff9d2e", bw: 34, bh: 30, hs: 24 });
  A.turkey = perch({ c: "#6e4a32", d: "#4e3322", belly: "#7f573b", hc: "#9fc3e6", hd: "#9fc3e6", wattle: "#e2372f", tail: "fan", fan: ["#6e4a32", "#8a5f3f", "#e8d7b8", "#5a3c28"], bc: "#e8d7b8", bd: "#c9b896", bl: 11,
    legs: "#e0a07a", bw: 44, bh: 36, ring: "#e2372f" });

  // the goose: the duck, made bigger and grey-white, with a longer neck
  A.goose = (function () {
    var c = "#eceef2", d = "#b9c0cc", h = at(132, 78);
    return svg(rig("t:0,0,0,-3",
      J("foot", 104, 170, "", ln("M104 164v16", "#f08a17", 5) + p("M92 190q12-14 28 0z", "#f08a17")) +
      J("tail", 50, 128, "w:15.6,2.6", p("M54 132q-22-6-30-26q24 0 38 16z", d)) +
      J("body", 90, 166, "", e(90, 136, 46, 30, c) + e(98, 148, 30, 14, "#fff")) +
      J("foot", 84, 170, "", ln("M84 164v16", "#ff9d2e", 5) + p("M70 190q14-14 30 0z", "#ff9d2e")) +
      J("wing", 106, 126, "r:14,10", p("M108 124q-10 26-48 22q-6-14 8-24q16-6 40 2z", d) + ln("M72 138q10 4 24-2M76 130q8 2 18-2", "#97a0ae", 2.5)) +
      J("neck", 116, 124, "r:-4,-8", ln("M116 124Q120 100 132 78", c, 20) +
        J("head", 132, 78, "r:-6,-8",
          h.e(6, -6, 17, 16, c) +
          h.jaw(18, 2, 24, 5, "#e07a10", "r:0,22", { gap: 6 }) + h.J("bill", 18, -1, "r:0,-12", h.p(18, -8, "q18-2 26 4q3 6-4 7h-22z", "#ff9d2e") + h.e(41, -3, 2, 1.6, "#2b2a33")) +
          cheek(132 + 4, 78 + 1, "#ffcf9e") + h.eye(9, -9, 4.8)))));
  })();

  A.bee = svg(rig("t:0,-4,0,-3;w:4.2,2.9",
    J("wing", 92, 90, "", e(78, 62, 16, 30, "#dff3ff", ' opacity=".85" transform="rotate(-20 78 62)"')) + J("wing", 104, 90, "", e(108, 58, 16, 32, "#eef9ff", ' opacity=".85" transform="rotate(14 108 58)"')) +
    p("M54 124l-18 4l18 7z", INK) + ln("M84 150l-4 12M98 153v12M112 150l4 12", INK, 3) +
    J("body", 96, 154, "", e(96, 122, 44, 32, "#ffd23e") + p("M72 95q-8 27 0 54l13 4q-8-31 0-61z", INK) + p("M98 90q-8 32 0 64h13q-8-32 0-64z", INK) + e(84, 104, 8, 4, "#fff", ' opacity=".35"')) +
    J("head", 132, 118, "r:0,-8", e(144, 114, 20, 20, "#ffd23e") + J("antler", 148, 98, "w:8.4,2.6", ln("M146 97q2-16 14-20M152 98q8-12 20-10", INK, 3) + e(160, 76, 3.5, 3.5, INK) + e(172, 88, 3.5, 3.5, INK)) +
      eye(150, 110, 5.6) + cheek(142, 122) + '<g class="m-shut">' + ln("M150 122q5 4 10 0", INK, 3) + "</g>" + J("m-open", 155, 122, "b:1,0;s:0,.2,0,.8", e(155, 125, 5, 5, MOUTH)))));

  A.frog = svg(rig("t:0,0,0,-2",
    p("M40 186q-14-30 14-44l14 30z", "#4fae4a") + p("M160 186q14-30-14-44l-14 30z", "#4fae4a") + e(46, 160, 4, 3, "#3d9440") + e(154, 164, 4, 3, "#3d9440") +
    J("body", 100, 188, "s:0,0,.05,-.04", e(100, 150, 50, 38, "#6cc94f") + e(100, 160, 32, 26, "#d6f3a1") + e(62, 140, 5, 4, "#4fae4a") + e(140, 146, 6, 5, "#4fae4a") + e(132, 130, 4, 3, "#4fae4a")) +
    p("M62 190q-14-2-18-10q20-8 34 4q-6 8-16 6z", "#4fae4a") + p("M138 190q14-2 18-10q-20-8-34 4q6 8 16 6z", "#4fae4a") +
    e(46, 186, 4, 3.5, "#8fdc6a") + e(56, 189, 4, 3.5, "#8fdc6a") + e(154, 186, 4, 3.5, "#8fdc6a") + e(144, 189, 4, 3.5, "#8fdc6a") +
    J("throat", 100, 130, "s:0,0,.5,.5", e(100, 136, 26, 17, "#eefac8") + e(90, 138, 7, 4, "#fff", ' opacity=".7"')) +
    J("head", 100, 132, "t:0,0,0,-5",
      e(100, 96, 54, 36, "#6cc94f") + e(70, 66, 20, 20, "#6cc94f") + e(130, 66, 20, 20, "#6cc94f") + e(100, 78, 3, 2, "#3d9440") +
      e(70, 66, 13, 13, "#fff") + e(130, 66, 13, 13, "#fff") + J("eye", 71, 67, "", e(71, 67, 7, 8, INK) + e(73.5, 64, 2.2, 2.2, "#fff")) + J("eye", 129, 67, "", e(129, 67, 7, 8, INK) + e(131.5, 64, 2.2, 2.2, "#fff")) +
      e(92, 88, 2, 1.5, "#3d9440") + e(108, 88, 2, 1.5, "#3d9440") + cheek(60, 100, "#ffb0a0") + cheek(140, 100, "#ffb0a0") + e(124, 80, 5, 3.5, "#4fae4a") +
      '<g class="m-shut">' + ln("M68 102q32 18 64 0", INK, 3.5) + "</g>" + J("m-open", 100, 102, "b:1,0;s:0,.2,0,.6", p("M66 100h68q-4 26-34 26q-30 0-34-26z", MOUTH) + e(100, 118, 16, 7, TONGUE)))));

  A.monkey = svg(rig("t:0,0,0,-9",
    J("tail", 138, 162, "w:8.4,2", ln("M136 164q38 6 36-26q-2-18-16-14q-10 6-2 16", "#8a5a36", 7)) +
    ln("M84 160v20", "#8a5a36", 16) + ln("M116 160v20", "#8a5a36", 16) + e(80, 186, 13, 6, "#e9c39a") + e(120, 186, 13, 6, "#e9c39a") +
    J("body", 100, 188, "", e(100, 144, 36, 36, "#8a5a36") + e(100, 150, 22, 25, "#e9c39a") + e(100, 160, 2, 2, "#c99a6a")) +
    J("arm", 70, 126, "r:126,24", ln("M70 126q-18 16-14 40", "#8a5a36", 13) + e(56, 170, 8.5, 8, "#e9c39a") + ln("M50 174l-2 4M56 177v4M62 174l2 4", "#e9c39a", 3)) +
    J("arm", 130, 126, "r:-126,-24", ln("M130 126q18 16 14 40", "#8a5a36", 13) + e(144, 170, 8.5, 8, "#e9c39a") + ln("M138 174l-2 4M144 177v4M150 174l2 4", "#e9c39a", 3)) +
    J("head", 100, 112, "t:0,-3,0,-3;w:3,2.1",
      J("ear", 58, 74, "", e(52, 74, 16, 16, "#8a5a36") + e(52, 74, 9, 9, "#e9c39a")) + J("ear", 142, 74, "", e(148, 74, 16, 16, "#8a5a36") + e(148, 74, 9, 9, "#e9c39a")) +
      e(100, 72, 44, 40, "#8a5a36") + p("M92 34q4-10 8-2q4-8 8 2q-8 6-16 0z", "#6f4526") +
      p("M100 46q-12-12-26 0q-12 14 0 28q-10 30 26 34q36-4 26-34q12-14 0-28q-14-12-26 0z", "#e9c39a") +
      ln("M78 56q7-5 14 0M108 56q7-5 14 0", "#8a5a36", 3) + eye(85, 68, 6.5) + eye(115, 68, 6.5) + cheek(74, 86) + cheek(126, 86) +
      e(96, 82, 2.5, 3, "#8a5a36") + e(104, 82, 2.5, 3, "#8a5a36") + mouth(100, 91, 10, 1))));

  A.owl = svg(ln("M16 186q84-10 168 0", "#7a5230", 12) + p("M166 178q14-14 24-8q-8 10-22 12z", "#4fae4a") + rig("",
    J("body", 100, 186, "s:0,0,.06,.05", e(100, 122, 52, 62, "#9a6b43") + e(100, 144, 34, 36, "#f0dcb8") +
      ln("M84 130q8 8 16 0q8 8 16 0M84 148q8 8 16 0q8 8 16 0M90 166q10 8 20 0", "#c79a63", 4) + e(60, 96, 4, 3, "#7d5332") + e(140, 96, 4, 3, "#7d5332")) +
    J("wing", 54, 106, "r:0,16", p("M52 100q-20 40 4 72q16-20 14-60z", "#7d5332") + ln("M50 128q6 6 12 2M52 146q6 6 10 2", "#5f3f24", 2.5)) +
    J("wing", 146, 106, "r:0,-16", p("M148 100q20 40-4 72q-16-20-14-60z", "#7d5332") + ln("M150 128q-6 6-12 2M148 146q-6 6-10 2", "#5f3f24", 2.5)) +
    e(86, 182, 10, 6, "#f39a1f") + e(114, 182, 10, 6, "#f39a1f") + ln("M80 182v6M86 183v6M92 182v6M108 182v6M114 183v6M120 182v6", "#d9820f", 2.5) +
    J("head", 100, 150, "t:0,2,0,5;w:5,1.2",
      p("M56 70q-8-26 2-42q14 12 24 26z", "#7d5332") + p("M144 70q8-26-2-42q-14 12-24 26z", "#7d5332") + e(100, 74, 46, 34, "#9a6b43") +
      e(76, 82, 25, 25, "#f0dcb8") + e(124, 82, 25, 25, "#f0dcb8") + e(76, 82, 17, 17, "#fff") + e(124, 82, 17, 17, "#fff") +
      J("eye", 77, 83, "", e(77, 83, 9, 10, INK) + e(80, 79, 3, 3, "#fff")) + J("eye", 123, 83, "", e(123, 83, 9, 10, INK) + e(126, 79, 3, 3, "#fff")) +
      ln("M58 62q12-8 28 2M142 62q-12-8-28 2", "#7d5332", 4) +
      p("M92 96h16l-8 8z", "#f39a1f") + J("jaw", 100, 100, "t:0,0,0,7", p("M93 100h14l-7 11z", "#e08a10")))));

  /* ---- winter ---- */
  A.snowman = svg(e(100, 189, 66, 8, "#e3eef7") + rig("t:0,0,0,-6",
    J("arm", 66, 124, "r:8,24", ln("M66 124l-36-22m10 6l-4-12m4 12l-12 4", "#7a5230", 5)) + J("arm", 134, 124, "r:-8,-24", ln("M134 124l36-22m-10 6l4-12m-4 12l12 4", "#7a5230", 5)) +
    J("body", 100, 188, "", e(100, 148, 48, 42, "#fff") + e(100, 154, 48, 36, "#e6f0f8") + e(100, 144, 45, 36, "#fff") +
      e(100, 132, 5, 5, INK) + e(100, 150, 5, 5, INK) + e(100, 168, 5, 5, INK) + e(101.5, 130.5, 1.5, 1.5, "#8a7f95") + e(101.5, 148.5, 1.5, 1.5, "#8a7f95")) +
    J("head", 100, 110, "w:4.2,2.2",
      e(100, 76, 36, 34, "#fff") + e(100, 82, 36, 28, "#eef5fb") + e(100, 74, 34, 30, "#fff") +
      p("M64 100q36 14 72 0v10q-36 14-72 0z", "#e2574c") + ln("M76 106v8M92 109v8M108 109v8M124 106v8", "#b3312a", 3) +
      J("scarf", 124, 108, "w:7.2,2.1", p("M120 106h16v30q-8 6-16 0z", "#e2574c") + ln("M122 126h12M122 118h12", "#b3312a", 3) + ln("M122 138v5M128 140v5M134 138v5", "#e2574c", 2.5)) +
      r(60, 40, 80, 9, 4.5, INK) + r(74, 6, 52, 38, 6, INK) + r(74, 30, 52, 9, 0, "#e2574c") + e(116, 32, 5, 4, "#3fb26c") + e(123, 36, 3, 3, "#ffd23e") +
      eye(85, 70, 6) + eye(115, 70, 6) + cheek(74, 84) + cheek(126, 84) + p("M100 76l30 6l-30 6z", "#ff8a2a") + ln("M108 79l1 6M116 80l1 4", "#e06a10", 1.5) + mouth(96, 92, 8))));

  A.boots = svg(e(100, 190, 92, 7, "#e3eef7") +
    J("puff", 40, 186, "b:.1,.1;s:0,0,1,1", e(34, 180, 9, 6, "#fff") + e(24, 186, 6, 4, "#fff")) + J("puff", 166, 186, "b:.1,.1;s:0,0,1,1", e(176, 178, 9, 6, "#fff") + e(188, 185, 6, 4, "#fff")) +
    J("boot-l", 70, 190, "h:4,-34,-12,1.5,0", p("M44 60h44v88h26q20 0 20 22v16h-90z", "#e2574c") + p("M44 176h90v12h-90z", "#7a3a2a") + ln("M56 188v-6M72 188v-6M88 188v-6M104 188v-6M120 188v-6", "#5a2a1e", 3) +
      r(38, 46, 56, 26, 13, "#fff8ec") + ln("M52 96h28M52 114h28M52 132h28", "#ffd23e", 4) + ln("M56 96l20 18M76 96l-20 18M56 114l20 18M76 114l-20 18", "#ffd23e", 2.5) + e(110, 160, 10, 5, "#f0736a")) +
    J("boot-r", 140, 190, "h:4,-34,-12,1.5,.5", p("M108 80h40v70h22q18 0 18 20v16h-80z", "#c9433a") + p("M108 176h80v12h-80z", "#6a3024") + ln("M118 188v-6M134 188v-6M150 188v-6M166 188v-6", "#4f2218", 3) +
      r(102, 66, 52, 24, 12, "#fff8ec") + ln("M116 112h24M116 128h24M116 144h24", "#ffd23e", 4) + e(166, 162, 9, 4.5, "#de5a50")));

  A.wind = svg(
    g("gust", 150, 120, ln("M118 112h44q16 0 16-12q0-10-10-10q-8 0-8 8", "#bfe3f7", 6) + ln("M122 132h60q12 0 12 10q0 8-8 8q-6 0-6-6", "#d6eefb", 6) + ln("M116 150h30", "#bfe3f7", 6) + ln("M124 94h20", "#d6eefb", 5)) +
    J("body", 72, 140, "s:0,0,.07,.07", scallop(72, 108, 34, 9, 24, "#e1edf8") + e(72, 108, 44, 36, "#e1edf8") + scallop(72, 104, 30, 9, 22, "#fff") + e(72, 104, 40, 32, "#fff") +
      ln("M48 84q8-6 16 0M78 84q8-6 16 0", "#9fb8cf", 3) + eye(56, 96, 6.5) + eye(86, 96, 6.5) +
      J("puffc", 48, 112, "s:0,0,.5,.5", e(46, 112, 9, 7, PINK, ' opacity=".8"')) + J("puffc", 92, 112, "s:0,0,.5,.5", e(94, 112, 9, 7, PINK, ' opacity=".8"')) +
      '<g class="m-shut">' + e(71, 117, 5, 6, "#7a9fbf") + "</g>" + J("m-open", 71, 117, "b:1,0;s:0,.4,0,.6", e(71, 119, 8, 10, "#5f86a8"))));

  // the body from the front, the head turned to the side
  A.penguin = svg(rig("t:0,0,0,-2",
    J("foot", 82, 186, "", p("M64 190q16-18 32 0z", "#ff9d2e")) + J("foot", 118, 186, "", p("M104 190q16-18 32 0z", "#ff9d2e")) +
    J("wing", 60, 100, "r:26,18", p("M60 96q-30 30-22 64q22-12 28-46z", "#2f3545")) + J("wing", 140, 100, "r:-26,-18", p("M140 96q30 30 22 64q-22-12-28-46z", "#2f3545")) +
    J("body", 100, 188, "", r(52, 50, 96, 136, 48, "#3a4154") + p("M100 72q34 0 36 52q0 58-36 58q-36 0-36-58q2-52 36-52z", "#fff") + e(100, 86, 24, 11, "#ffe9a0", ' opacity=".8"') + ln("M92 150q8 5 16 0", "#e6eef5", 3)) +
    J("head", 100, 68, "r:-34,-6",
      e(100, 46, 34, 30, "#3a4154") + p("M106 26q26 2 26 24q-2 16-24 16q-14-10-2-40z", "#fff") + e(86, 60, 11, 7, "#ffb23e") +
      jaw(126, 52, 27, 5, "#e08a10", "r:6,22", { gap: 6 }) + J("bill", 126, 49, "r:-6,-8", p("M126 42q24 0 31 8v2.500h-31z", "#3a4154") + ln("M132 49h18", "#ff9d2e", 2.5)) + eye(115, 42, 5.6))));

  A.seal = (function () {
    var c = "#a9bbcd", d = "#8b9fb5", lt = "#dfe8f1", h = at(136, 106);
    return svg(rig("t:0,0,0,-3",
      J("tail", 36, 172, "r:6,20", p("M44 168q-24-16-40-4q12 6 8 16q12 8 32-2z", d)) +
      p("M128 164q26 0 40 18q-24 8-44-4z", d) +
      J("body", 86, 188, "", e(84, 164, 54, 24, c) + e(96, 176, 40, 10, lt) + e(58, 154, 4, 3, d) + e(76, 148, 5, 3.5, d) + e(96, 152, 3, 2.5, d) + e(46, 164, 3, 2.5, d)) +
      J("neck", 118, 162, "r:-8,-10", ln("M118 160L136 110", c, 38) + ln("M130 154L142 122", lt, 14) +
        J("head", 136, 106, "r:-16,-10",
          h.e(6, -6, 22, 20, c) + h.e(-8, -6, 2, 3, d) + h.jaw(14, 6, 21, 6, lt, "r:4,24") + h.e(24, 0, 13, 11, lt) + h.e(35, -5, 5, 4, INK) +
          h.e(22, 1, 1, 1, d) + h.e(27, 3, 1, 1, d) + h.ln(26, 2, "l20 3m-20 0l19 9m-19-12l22-3", "#fff", 1.6) + h.eye(11, -10, 6.2) + cheek(136 + 8, 106 + 2))) +
      J("wing", 112, 168, "r:0,-28", p("M108 164q26 2 38 22q-24 6-42-8z", c) + ln("M134 180l6 4M128 181l5 5", d, 2))));
  })();

  A.santa = svg(p("M40 96q-22 20-12 62q8 22 34 22q-8-40 6-76z", "#8a5a36") + ln("M44 96q10-8 18 2", "#ffd23e", 4) + rig("t:0,0,0,-3",
    ln("M82 160v18", "#d6332b", 22) + ln("M118 160v18", "#d6332b", 22) + r(66, 172, 32, 8, 4, "#fff") + r(102, 172, 32, 8, 4, "#fff") + p("M64 190v-8q0-4 4-4h28v12zM104 190v-12h28q4 0 4 4v8z", INK) +
    J("body", 100, 188, "s:0,0,.06,.07", e(100, 140, 52, 44, "#e2372f") + r(92, 100, 16, 84, 0, "#fff") + r(48, 136, 104, 14, 4, INK) + r(88, 132, 24, 22, 4, "#ffd23e") + r(94, 138, 12, 10, 2, INK) +
      e(100, 112, 3, 3, "#d9d9d9") + e(100, 124, 3, 3, "#d9d9d9") + e(100, 166, 3, 3, "#d9d9d9")) +
    J("arm", 56, 118, "r:26,14", ln("M56 120q-20 12-18 36", "#e2372f", 16) + r(28, 150, 20, 8, 4, "#fff") + e(38, 164, 10, 9, "#2f8f55")) +
    J("arm", 144, 118, "r:-26,-14", ln("M144 120q20 12 18 36", "#e2372f", 16) + r(152, 150, 20, 8, 4, "#fff") + e(162, 164, 10, 9, "#2f8f55")) +
    J("head", 100, 116, "t:0,-2,0,-4;w:1.8,2.1",
      e(100, 70, 34, 32, "#ffd9bf") + J("beard", 100, 76, "s:0,0,.03,.09", p("M62 72q-4 50 38 56q42-6 38-56q-12 10-38 10q-26 0-38-10z", "#fff") + ln("M80 104q6 6 12 0M106 110q6 6 12 0M94 118q6 4 12 0", "#e6eef5", 2.5)) +
      '<g class="m-shut"></g>' + J("m-open", 100, 92, "b:1,0;s:0,.3,0,.7", e(100, 96, 10, 9, MOUTH) + e(100, 100, 5, 3, TONGUE)) +
      p("M70 82q14-12 30 0q16-12 30 0q-10 14-30 6q-20 8-30-6z", "#f4f1ea") +
      ln("M78 58q7-5 14 0M108 58q7-5 14 0", "#fff", 4) + eye(85, 67, 5.5) + eye(115, 67, 5.5) + cheek(74, 78, "#ff8f8f") + cheek(126, 78, "#ff8f8f") + e(100, 77, 7, 6, "#f59a8a") +
      p("M64 52q4-40 46-36q26 4 40 34q-10-6-18-4q-34-10-68 6z", "#e2372f") + J("pom", 150, 50, "w:10.8,2.2", e(152, 52, 11, 11, "#fff")) + r(60, 44, 80, 16, 8, "#fff"))));

  var LIGHTS = [[88, 62, "#ffd23e"], [112, 78, "#e2372f"], [80, 96, "#4cb3f0"], [122, 110, "#ffd23e"], [70, 128, "#e2372f"], [102, 122, "#ff8fc0"], [134, 140, "#4cb3f0"], [86, 150, "#ffd23e"], [60, 158, "#ff8fc0"], [116, 158, "#e2372f"]];
  A.tree = svg(r(88, 160, 24, 22, 4, "#8a5a36") + p("M74 178h52l-6 12h-40z", "#c9433a") + r(72, 174, 56, 7, 3, "#e2574c") +
    J("body", 100, 188, "w:2,2.5",
      p("M100 96l62 72q-62 16-124 0z", "#2f8f55") + p("M100 60l50 62q-50 14-100 0z", "#36a060") + p("M100 26l38 52q-38 12-76 0z", "#3fb26c") +
      ln("M60 150q40 16 82 2M70 108q30 12 62 0M82 68q18 8 38 0", "#fff3c9", 2.5) + e(96, 142, 5, 5, "#ffd23e") + e(124, 126, 4.5, 4.5, "#fff") + e(92, 84, 4.5, 4.5, "#fff") + e(74, 144, 4, 4, "#fff") +
      LIGHTS.map(function (l, i) { return '<circle class="light" style="animation-delay:-' + (i * .37).toFixed(2) + 's" cx="' + l[0] + '" cy="' + l[1] + '" r="6" fill="' + l[2] + '"/>'; }).join("") +
      J("topstar", 100, 22, "", J("glow", 100, 22, "s:0,0,.45,.45;w:8.4,2", star(100, 22, 17, "#ffd23e") + e(100, 22, 4, 4, "#fff3c4")))));

  A.fire = svg(
    e(100, 186, 70, 7, "#5f4a3a", ' opacity=".35"') + r(40, 166, 120, 18, 9, "#8a5a36", ' transform="rotate(8 100 175)"') + r(40, 166, 120, 18, 9, "#a06a3c", ' transform="rotate(-8 100 175)"') +
    e(46, 184, 7, 8, "#d9a066") + e(154, 184, 7, 8, "#d9a066") + e(46, 184, 3.5, 4, "#b97a45") + e(154, 184, 3.5, 4, "#b97a45") +
    J("spark", 100, 60, "b:1,1;t:0,-10,0,-26", e(70, 60, 3, 3, "#ffd23e") + e(132, 46, 2.5, 2.5, "#ffb52e") + e(110, 20, 2, 2, "#ffd23e")) +
    J("blaze", 100, 174, "s:0,0,.05,.26",
      g("flame f1", 100, 172, p("M100 20q44 50 40 100q-2 46-40 52q-38-6-40-52q-2-34 20-56q0 24 12 28q-6-40 8-72z", "#ff7a1f")) +
      g("flame f2", 100, 172, p("M100 70q28 34 24 64q-2 30-24 36q-22-6-24-36q0-20 12-32q2 14 8 16q-4-24 4-48z", "#ffb52e")) +
      g("flame f3", 100, 172, p("M100 112q14 20 12 34q-2 16-12 20q-10-4-12-20q0-10 6-16q2 8 4 8q-2-12 2-26z", "#fff1a8")) +
      eye(88, 148, 5) + eye(112, 148, 5) + '<g class="m-shut">' + ln("M94 158q6 5 12 0", INK, 3) + "</g>" + J("m-open", 100, 158, "b:1,0;s:0,.3,0,.7", e(100, 161, 6, 5, "#c2410c"))));

  /* ---- scenery ---- */
  var P = {};
  P.tree = svg(r(90, 120, 20, 70, 6, "#8a5a36") + g("sway", 100, 130, scallop(100, 78, 34, 9, 30, "#4fae4a") + e(100, 78, 44, 40, "#5cc05a") + e(84, 66, 16, 12, "#7ad46e")));
  P.pine = svg(r(90, 150, 20, 40, 5, "#7a5230") + g("sway", 100, 160, p("M100 84l58 78q-58 14-116 0z", "#2f7d5b") + p("M100 46l46 64q-46 12-92 0z", "#358a64") + p("M100 12l34 50q-34 10-68 0z", "#3b9a6e")));
  P.snowpine = svg(r(90, 150, 20, 40, 5, "#7a5230") + g("sway", 100, 160, p("M100 84l58 78q-58 14-116 0z", "#2f7d5b") + p("M100 46l46 64q-46 12-92 0z", "#358a64") + p("M100 12l34 50q-34 10-68 0z", "#3b9a6e") +
    p("M100 12l22 32q-12-6-22 2q-10-8-22-2z", "#fff") + p("M100 46l30 42q-14-8-30 2q-16-10-30-2z", "#fff") + p("M100 84l38 52q-18-10-38 2q-20-12-38-2z", "#fff")));
  P.palm = svg(ln("M96 190q-6-60 10-110", "#b9824a", 14) + ln("M92 170h14M92 150h16M94 130h16M98 110h14", "#96652f", 3) +
    g("sway", 106, 82, p("M106 82q-40-34-78-6q40-8 78 6z", "#4fae4a") + p("M106 82q40-34 78-6q-40-8-78 6z", "#4fae4a") + p("M106 82q-30-50-70-44q40 10 70 44z", "#5cc05a") + p("M106 82q30-50 70-44q-40 10-70 44z", "#5cc05a") + p("M106 82q-4-50 6-70q8 30-6 70z", "#6cc94f")));
  function flower(c, mid) { return svg(ln("M100 190v-90", "#4fae4a", 7) + p("M100 150q-26-4-30-26q26 0 30 26z", "#5cc05a") + g("sway", 100, 150, scallop(100, 74, 24, 6, 20, c) + e(100, 74, 16, 16, mid))); }
  P.flower = flower("#ff8fc0", "#ffd23e"); P.daisy = flower("#fff", "#ffd23e"); P.sunflower = flower("#ffc928", "#8a5a36"); P.tulip = svg(ln("M100 190v-90", "#4fae4a", 7) + p("M100 160q26-6 30-30q-26 2-30 30z", "#5cc05a") + g("sway", 100, 150, p("M72 60q4 50 28 50q24 0 28-50l-14 16l-14-22l-14 22z", "#e2574c")));
  P.cactus = svg(ln("M100 190v-120", "#4fae4a", 34) + ln("M100 130h-34v-26", "#4fae4a", 20) + ln("M100 150h36v-34", "#4fae4a", 20) + ln("M100 80v20M92 120v16M108 150v16", "#7ad46e", 3) + e(100, 56, 9, 8, "#ff8fc0"));
  P.reeds = svg(g("sway", 100, 190, ln("M70 190q-4-60 6-100M100 190q0-70-4-120M128 190q6-50 0-90", "#5a9a3f", 6) + r(68, 76, 14, 38, 7, "#8a5a36") + r(89, 50, 14, 42, 7, "#8a5a36") + r(121, 84, 14, 36, 7, "#8a5a36")));
  P.barn = svg(p("M20 190v-96l80-64l80 64v96z", "#d63b2f") + p("M10 100l90-74l90 74l-10 10l-80-66l-80 66z", "#fff") + r(68, 110, 64, 80, 0, "#8f241c") + ln("M68 110l64 80M132 110l-64 80M68 110h64v80h-64z", "#fff", 5) + e(100, 76, 14, 14, "#fff") + e(100, 76, 9, 9, "#8f241c"));
  P.house = svg(r(30, 96, 140, 94, 4, "#ffe2a8") + p("M14 104l86-76l86 76z", "#c94f3d") + r(130, 36, 18, 40, 2, "#a8402f") + r(52, 124, 34, 66, 4, "#8b5a2b") + e(78, 158, 3.5, 3.5, "#ffd23e") + r(106, 120, 44, 38, 4, "#7fd0ff") + ln("M128 120v38M106 139h44", "#fff", 4));
  P.cabin = svg(r(30, 100, 140, 90, 4, "#8a5a36") + ln("M30 122h140M30 144h140M30 166h140", "#6f4526", 3) + p("M14 108l86-72l86 72z", "#fff") + r(126, 44, 18, 36, 2, "#7a3a2a") + r(56, 130, 32, 60, 4, "#5b3418") + r(106, 124, 42, 34, 4, "#ffd98a") + ln("M127 124v34M106 141h42", "#8a5a36", 4));
  P.gift = svg(r(36, 90, 128, 100, 8, "#e2574c") + r(28, 70, 144, 30, 8, "#f0736a") + r(88, 70, 24, 120, 0, "#ffd23e") + p("M100 70q-40-50-56-20q0 24 56 20zM100 70q40-50 56-20q0 24-56 20z", "#ffd23e"));
  P.mitten = svg(p("M60 80q0-50 40-50q40 0 40 50v60h-80z", "#3aa0e0") + p("M140 96q30-10 34 12q0 20-34 22z", "#3aa0e0") + r(52, 136, 96, 36, 10, "#fff") + ln("M76 70l12 12l12-12l12 12l12-12", "#fff", 5));
  P.fish = svg(g("sway", 100, 100, p("M40 100q40-50 100 0q-60 50-100 0z", "#ff9d2e") + p("M134 100l40-30v60z", "#f08a17") + e(70, 92, 7, 7, "#fff") + e(71, 93, 3.5, 3.5, INK)));
  P.teddy = svg(e(70, 52, 18, 18, "#b97a45") + e(130, 52, 18, 18, "#b97a45") + e(100, 78, 40, 36, "#c98a52") + e(100, 150, 44, 40, "#c98a52") + e(100, 156, 24, 24, "#e9c39a") + e(100, 90, 16, 12, "#e9c39a") +
    e(84, 72, 5, 5.5, INK) + e(116, 72, 5, 5.5, INK) + e(100, 86, 5, 4, INK) + e(54, 136, 14, 18, "#b97a45") + e(146, 136, 14, 18, "#b97a45") + e(72, 184, 18, 10, "#b97a45") + e(128, 184, 18, 10, "#b97a45"));
  P.stocking = svg(p("M70 30h56v90q0 20 20 24q24 6 22 26q-2 16-22 16h-60q-18 0-18-20z", "#e2574c") + r(62, 22, 72, 30, 10, "#fff") + ln("M76 84h44M76 106h44", "#ffd23e", 5));
  P.cloud = svg(g("drift", 100, 100, e(60, 116, 40, 30, "#fff") + e(104, 96, 48, 42, "#fff") + e(146, 118, 38, 28, "#fff") + r(40, 112, 126, 34, 17, "#fff")));
  P.sun = svg(g("rays", 100, 100, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return r(94, 4, 12, 30, 6, "#ffd23e", ' opacity=".8" transform="rotate(' + i * 30 + ' 100 100)"'); }).join("")) +
    e(100, 100, 54, 54, "#ffd93b") + eye(82, 92, 6) + eye(118, 92, 6) + cheek(68, 106, "#ffb46b") + cheek(132, 106, "#ffb46b") + ln("M88 112q12 10 24 0", INK, 3.5));
  P.moon = svg(e(100, 100, 70, 70, "#fff3c4") + e(76, 78, 12, 12, "#f1e2a6") + e(124, 120, 16, 16, "#f1e2a6") + e(112, 66, 7, 7, "#f1e2a6") +
    g("eye", 84, 104, ln("M76 104q8 8 16 0", INK, 3.5)) + g("eye", 124, 96, ln("M116 96q8 8 16 0", INK, 3.5)) + ln("M94 124q10 8 20 0", INK, 3.5));
  P.star = svg(g("twinkle", 100, 100, star(100, 100, 60, "#ffe680")));
  P.slide = svg(ln("M40 190v-130M76 190v-130M40 90h36M40 120h36M40 150h36M40 180h36", "#e2574c", 8) + r(30, 52, 60, 12, 6, "#e2574c") + p("M82 56q40 10 70 90q10 26 34 28v16q-36 0-52-40q-24-66-56-78z", "#ffc83a") + p("M84 50q46 8 76 92q8 18 26 22v8q-24-2-36-30q-28-70-68-78z", "#fff"));
  P.swing = svg(ln("M30 190l40-160h60l40 160", "#4b8fd6", 9) + ln("M84 30v104M116 30v104", "#7a6a5a", 4) + g("sway", 100, 30, r(74, 130, 52, 12, 6, "#e2574c") + r(74, 124, 52, 8, 4, "#fff")));
  P.iceberg = svg(p("M10 190l44-110l26 40l34-100l76 170z", "#fff") + p("M114 20l76 170h-60q-4-90-16-170z", "#cfe8f7") + p("M54 80l26 40l-10 70h-30z", "#e6f4fb"));
  P.grass = svg(ln("M70 190q-6-30-16-40M90 190q0-40-6-56M110 190q2-36 10-50M130 190q6-26 18-36", "#4fae4a", 6));
  P.sleigh = svg(ln("M30 170q-14 0-14-14M30 170h130q20 0 20-20", "#ffd23e", 7) + ln("M60 170v-16M130 170v-16", "#ffd23e", 6) + p("M36 100q0 54 50 54h60q24 0 24-40v-34q-22 2-30 30h-70q-20 0-34-10z", "#e2372f") + p("M36 100q14 10 34 10h70q8-28 30-30v12q-14 4-20 30h-80q-20 0-34-10z", "#ffd23e"));

  /* Acting. rigOf reads the joints of a drawn character once; pose sets them for a = how far into
     its sounding pose (0..1), v = how loud right now (0..1), t = seconds, for the trembles. */
  function rigOf(root) {
    var els = root.querySelectorAll("[data-m]"), out = [];
    for (var i = 0; i < els.length; i++) {
      var part = { el: els[i], quick: /jaw|bill|m-open|throat/.test(els[i].getAttribute("class")) }, bits = els[i].getAttribute("data-m").split(";");
      for (var j = 0; j < bits.length; j++) { var kv = bits[j].split(":"); part[kv[0]] = kv[1].split(",").map(Number); }
      out.push(part);
    }
    return out;
  }
  // a = how far into the sounding pose, v = loudness right now (mouths follow this), u = the same
  // loudness smoothed over a moment (bodies follow this, so they swell and settle, not shake)
  function pose(parts, a, v, t, u) {
    a = a * a * (3 - 2 * a);                               // ease in and out of the pose
    if (u == null) u = v;
    for (var i = 0; i < parts.length; i++) {
      var q = parts[i], s = "", k = q.quick ? v : u;
      var hop = q.h ? a * Math.max(0, Math.sin(6.283 * (t * q.h[3] + q.h[4]))) : 0;   // up through the arc, then rest on the ground
      if (q.t || q.h) s += "translate(" + ((q.t ? a * q.t[0] + k * q.t[2] : 0) + (q.h ? hop * q.h[0] : 0)).toFixed(2) + "px," + ((q.t ? a * q.t[1] + k * q.t[3] : 0) + (q.h ? hop * q.h[1] : 0)).toFixed(2) + "px) ";
      if (q.r || q.w || q.h) s += "rotate(" + ((q.r ? a * q.r[0] + k * q.r[1] : 0) + (q.w ? a * q.w[0] * Math.sin(t * 6.283 * q.w[1]) : 0) + hop * (q.h ? q.h[2] : 0)).toFixed(2) + "deg) ";
      if (q.s || q.b) { var b = q.b || [1, 1], g = q.s || [0, 0, 0, 0]; s += "scale(" + (b[0] + a * g[0] + k * g[2]).toFixed(3) + "," + (b[1] + a * g[1] + k * g[3]).toFixed(3) + ")"; }
      q.el.style.transform = s;
    }
  }
  function rest(parts) { for (var i = 0; i < parts.length; i++) parts[i].el.style.transform = ""; }

  window.ART = { pic: A, prop: P, rigOf: rigOf, pose: pose, rest: rest };
})();
