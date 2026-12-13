/* Animal sound book. Pages of animals on one side, a grid of sound buttons on the other.
   Tapping a button, or an animal on the page, plays that animal's recording.
   Plain ES5-style script so that an old hand-me-down iPad runs it. */
(function () {
  "use strict";

  // c / cd: the button's colour and its shaded side.
  var ANIMALS = [
    { id: "cow",      pic: "🐄", name: "cow",      says: "Moo",              c: "#ff6b5e", cd: "#c9382c" },
    { id: "pig",      pic: "🐖", name: "pig",      says: "Oink",             c: "#ff8fc0", cd: "#d4558f" },
    { id: "sheep",    pic: "🐑", name: "sheep",    says: "Baa",              c: "#5cc8f0", cd: "#2590bd" },
    { id: "horse",    pic: "🐎", name: "horse",    says: "Neigh",            c: "#ffa53d", cd: "#cf7410" },
    { id: "rooster",  pic: "🐓", name: "rooster",  says: "Cock-a-doodle-doo", c: "#ff6b5e", cd: "#c9382c" },
    { id: "duck",     pic: "🦆", name: "duck",     says: "Quack",            c: "#5fd08a", cd: "#2a9c58" },
    { id: "goat",     pic: "🐐", name: "goat",     says: "Maa",              c: "#b78cf2", cd: "#8257c4" },
    { id: "frog",     pic: "🐸", name: "frog",     says: "Ribbit",           c: "#5cc8f0", cd: "#2590bd" },
    { id: "dog",      pic: "🐕", name: "dog",      says: "Woof",             c: "#ffa53d", cd: "#cf7410" },
    { id: "cat",      pic: "🐈", name: "cat",      says: "Meow",             c: "#b78cf2", cd: "#8257c4" },
    { id: "bird",     pic: "🐦", name: "bird",     says: "Tweet",            c: "#5fd08a", cd: "#2a9c58" },
    { id: "bee",      pic: "🐝", name: "bee",      says: "Bzzz",             c: "#ff8fc0", cd: "#d4558f" },
    { id: "lion",     pic: "🦁", name: "lion",     says: "Roar",             c: "#ffa53d", cd: "#cf7410" },
    { id: "elephant", pic: "🐘", name: "elephant", says: "Toot",             c: "#5cc8f0", cd: "#2590bd" },
    { id: "monkey",   pic: "🐒", name: "monkey",   says: "Ooh ooh",          c: "#ff6b5e", cd: "#c9382c" },
    { id: "owl",      pic: "🦉", name: "owl",      says: "Hoo hoo",          c: "#b78cf2", cd: "#8257c4" },
    { id: "wolf",     pic: "🐺", name: "wolf",     says: "Awoo",             c: "#5fd08a", cd: "#2a9c58" }
  ];

  // x, y: where the animal stands, in % of the page. s: its size, in % of the page's shorter side.
  // d: delay of its idle sway. Scenery is plain markup: <i class="e"> is a picture, other <i> are shapes.
  var PAGES = [
    { words: "Good morning, farm!", sky: "sky-day",
      scene: '<i class="sun" style="left:6%;top:7%"></i><i class="cloud" style="left:44%;top:9%"></i><i class="cloud" style="left:76%;top:22%;transform:scale(.7)"></i>' +
             '<i class="hill" style="left:-20%;top:38%;width:80%;height:60%;background:#8fd46a"></i><i class="hill" style="left:45%;top:34%;width:85%;height:60%;background:#7cc95a"></i>' +
             '<i class="barn" style="left:60%;top:16%"></i><i class="ground" style="background:#6fbf4d"></i><i class="fence" style="top:47%"></i>' +
             '<i class="e" style="left:8%;top:44%;--s:12">🌻</i><i class="e" style="left:50%;top:92%;--s:9">🌼</i>',
      animals: [ { id: "cow", x: 20, y: 68, s: 30, d: 0 }, { id: "horse", x: 44, y: 46, s: 26, d: .6, flip: 1 }, { id: "pig", x: 54, y: 78, s: 26, d: 1.1 }, { id: "sheep", x: 84, y: 66, s: 26, d: 1.7, flip: 1 } ] },
    { words: "Splish, splash by the pond!", sky: "sky-pond",
      scene: '<i class="cloud" style="left:10%;top:8%"></i><i class="cloud" style="left:66%;top:14%;transform:scale(.8)"></i>' +
             '<i class="hill" style="left:-10%;top:36%;width:120%;height:60%;background:#8fd46a"></i><i class="ground" style="background:#74c455"></i>' +
             '<i class="water" style="left:26%;top:56%;width:62%;height:36%"></i>' +
             '<i class="e" style="left:92%;top:38%;--s:22">🌳</i><i class="e" style="left:30%;top:62%;--s:8">🌿</i><i class="e" style="left:86%;top:80%;--s:8">🌾</i>',
      animals: [ { id: "rooster", x: 18, y: 48, s: 30, d: .2, flip: 1 }, { id: "goat", x: 70, y: 38, s: 26, d: .9 }, { id: "duck", x: 58, y: 70, s: 26, d: 1.4 }, { id: "frog", x: 24, y: 84, s: 24, d: .5, flip: 1 } ] },
    { words: "Who plays in the garden?", sky: "sky-day",
      scene: '<i class="sun" style="right:6%;top:6%"></i><i class="cloud" style="left:8%;top:10%"></i>' +
             '<i class="house" style="left:8%;top:28%"></i><i class="ground" style="background:#7ccf5c;height:74%"></i><i class="fence" style="top:49%;left:52%"></i>' +
             '<i class="e" style="left:88%;top:36%;--s:26">🌳</i><i class="e" style="left:60%;top:60%;--s:9">🌷</i><i class="e" style="left:42%;top:92%;--s:9">🌼</i><i class="e" style="left:92%;top:90%;--s:9">🌷</i>',
      animals: [ { id: "dog", x: 34, y: 74, s: 34, d: 0, flip: 1 }, { id: "cat", x: 72, y: 78, s: 28, d: .8 }, { id: "bird", x: 84, y: 22, s: 18, d: 1.3 }, { id: "bee", x: 56, y: 40, s: 16, d: .4 } ] },
    { words: "Far away, where it is hot…", sky: "sky-gold",
      scene: '<i class="sun" style="left:42%;top:8%;background:#fff1a8"></i>' +
             '<i class="hill" style="left:-30%;top:40%;width:90%;height:50%;background:#e9b24f"></i><i class="hill" style="left:40%;top:36%;width:100%;height:60%;background:#e2a640"></i>' +
             '<i class="ground" style="background:#d99a35"></i>' +
             '<i class="e" style="left:10%;top:36%;--s:30">🌴</i><i class="e" style="left:92%;top:40%;--s:24">🌴</i><i class="e" style="left:48%;top:92%;--s:9">🌵</i>',
      animals: [ { id: "elephant", x: 28, y: 66, s: 38, d: 0, flip: 1 }, { id: "lion", x: 68, y: 76, s: 30, d: .7 }, { id: "monkey", x: 80, y: 36, s: 22, d: 1.2 } ] },
    { words: "Shh… it is night time.", sky: "sky-night",
      scene: '<i class="stars"></i><i class="moon" style="right:8%;top:8%"></i>' +
             '<i class="hill" style="left:-20%;top:44%;width:90%;height:60%;background:#1f5a4a"></i><i class="hill" style="left:40%;top:40%;width:90%;height:60%;background:#1a4f41"></i>' +
             '<i class="ground" style="background:#17463a"></i>' +
             '<i class="e" style="left:14%;top:40%;--s:34">🌲</i><i class="e" style="left:34%;top:46%;--s:22">🌲</i><i class="e" style="left:94%;top:52%;--s:26">🌲</i>',
      animals: [ { id: "owl", x: 15, y: 28, s: 26, d: .3 }, { id: "wolf", x: 62, y: 70, s: 32, d: 1 } ] }
  ];

  function $(id) { return document.getElementById(id); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  // ANIMAL_SOUNDS, when a page defines it, holds the recordings as data: URLs (the one-file build).
  var inline = window.ANIMAL_SOUNDS || null;
  var byId = {}, keys = {}, onPage = {}, pageEls = [], page = 0;
  ANIMALS.forEach(function (a) { byId[a.id] = a; });

  /* ---------- sound ---------- */
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, buffers = {}, playing = null, wanted = null;

  function b64ToBuffer(url) {
    var bin = atob(url.slice(url.indexOf(",") + 1)), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out.buffer;
  }
  function decode(id, data) {
    ctx.decodeAudioData(data, function (buf) {            // callback form: Safari before 14.1 has no promise form
      buffers[id] = buf;
      if (wanted === id) { wanted = null; start(id); }
    }, function () {});
  }
  function load(id) {
    if (inline && inline[id]) { decode(id, b64ToBuffer(inline[id])); return; }
    var x = new XMLHttpRequest();
    x.open("GET", "sounds/" + id + ".mp3");
    x.responseType = "arraybuffer";
    x.onload = function () { if (x.status === 200 || x.status === 0) decode(id, x.response); };
    x.send();
  }
  function initAudio() {
    if (!AC || ctx) return;
    ctx = new AC();
    ANIMALS.forEach(function (a) { load(a.id); });
  }
  // Safari only lets sound start from inside a touch, and suspends it again after a phone call or a
  // switch of apps, so every touch wakes it.
  function wake() { if (ctx && ctx.state !== "running" && ctx.resume) ctx.resume(); }

  function stop() {
    if (!playing) return;
    var p = playing; playing = null;
    p.src.onended = null;
    try { p.gain.gain.setValueAtTime(1, ctx.currentTime); p.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + .04); p.src.stop(ctx.currentTime + .05); } catch (e) {}
    quiet(p.id);
  }
  function start(id) {
    var src = ctx.createBufferSource(), gain = ctx.createGain();
    src.buffer = buffers[id]; src.connect(gain); gain.connect(ctx.destination);
    var me = { id: id, src: src, gain: gain };
    src.onended = function () { if (playing === me) { playing = null; quiet(id); } };
    playing = me;
    src.start(0);
  }

  /* ---------- an animal speaks ---------- */
  // Mashing: a second press on the animal that is speaking lets it finish, and two different
  // presses landing together (a palm, both hands) play one sound, not a stutter of several.
  var bubbleTimer = 0, lastAt = 0, lastId = null;
  function speak(id) {
    var a = byId[id]; if (!a) return;
    var now = Date.now();
    if (now - lastAt < 250 || (id === lastId && (playing || wanted) && now - lastAt < 1200)) return;
    lastAt = now; lastId = id;
    initAudio(); wake(); stop();
    wanted = null;
    if (ctx && buffers[id]) start(id);
    else { wanted = id; setTimeout(function () { if (!playing || playing.id !== id) quiet(id); }, 1600); }   // no sound (yet): still act it out

    keys[id].classList.add("on");
    var words = $("words");
    words.innerHTML = "The " + a.name + " says <b>" + a.says + "!</b>";
    words.classList.remove("pop"); void words.offsetWidth; words.classList.add("pop");

    var stage = $("stage"), sr = stage.getBoundingClientRect(), bubble = $("bubble"), cameo = $("cameo");
    var star = pageEls[page].querySelector('[data-id="' + id + '"]');
    var x, y;
    if (star) {
      star.classList.add("sing");
      var r = star.getBoundingClientRect();
      x = r.left + r.width / 2 - sr.left; y = r.top - sr.top;
      cameo.classList.remove("show");
    } else {                                              // not on this page: it pops up from the bottom
      cameo.firstChild.textContent = a.pic;
      cameo.classList.add("show");
      x = sr.width / 2; y = sr.height * .5;
    }
    bubble.textContent = a.says + "!";
    var half = bubble.offsetWidth / 2 + 10;
    bubble.style.left = Math.max(half, Math.min(sr.width - half, x)) + "px";
    bubble.style.top = Math.max(bubble.offsetHeight + 16, y - 6) + "px";
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
  }
  function quiet(id) {
    keys[id].classList.remove("on");
    var star = document.querySelectorAll('.animal[data-id="' + id + '"]');
    for (var i = 0; i < star.length; i++) star[i].classList.remove("sing");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(function () { if (!playing) { $("bubble").classList.remove("show"); $("cameo").classList.remove("show"); } }, 350);
  }

  /* ---------- pages ---------- */
  function show(n, dir) {
    n = (n + PAGES.length) % PAGES.length;
    stop(); wanted = null;
    $("bubble").classList.remove("show"); $("cameo").classList.remove("show");
    pageEls.forEach(function (p, i) { p.className = "page " + PAGES[i].sky + (i === n ? " show" + (dir ? (dir > 0 ? " in-next" : " in-prev") : "") : ""); });
    page = n;
    $("words").textContent = PAGES[n].words;
    var dots = $("dots").children;
    for (var i = 0; i < dots.length; i++) dots[i].className = i === n ? "on" : "";
    ANIMALS.forEach(function (a) { keys[a.id].classList.toggle("here", onPage[a.id] === n); });
  }

  /* ---------- sizes ---------- */
  function layout() {
    var w = window.innerWidth, h = window.innerHeight, tall = h > w * 1.05, n = ANIMALS.length;
    document.body.classList.toggle("tall", tall);
    // The grid of buttons takes about a third of the screen; pick the column count that gives the biggest buttons.
    var boxW = tall ? w - 60 : w * .34, boxH = tall ? h * .36 : h - 60 - Math.min(w * .05, 60), best = 0, cols = 1;
    for (var c = 1; c <= n; c++) {
      var rows = Math.ceil(n / c), b = Math.min(boxW / (c * 1.16), boxH / (rows * 1.16));
      if (b > best) { best = b; cols = c; }
    }
    var root = document.documentElement.style;
    root.setProperty("--b", Math.floor(Math.min(best, 150)) + "px");
    root.setProperty("--cols", cols);
    var s = $("stage").getBoundingClientRect();
    root.setProperty("--u", (Math.min(s.width, s.height * 1.25) / 100).toFixed(2) + "px");
    s = $("stage").getBoundingClientRect();                // the words' height follows --u, so measure once more
    root.setProperty("--u", (Math.min(s.width, s.height * 1.25) / 100).toFixed(2) + "px");
  }

  /* ---------- build ---------- */
  function press(node, fn) {
    // pointerdown, not click: a toddler's press is long and sloppy, and the sound should come at once
    var ev = window.PointerEvent ? "pointerdown" : "touchstart";
    node.addEventListener(ev, function (e) { e.preventDefault(); node.classList.add("down"); fn(e); });
    ["pointerup", "pointercancel", "touchend", "touchcancel", "blur"].forEach(function (t) {
      window.addEventListener(t, function () { node.classList.remove("down"); });
    });
    node.addEventListener("click", function (e) { if (e.detail === 0) fn(e); });   // keyboard and switch access
  }

  PAGES.forEach(function (p, i) {
    var pg = el("div", "page");
    pg.innerHTML = p.scene;
    p.animals.forEach(function (pos) {
      var a = byId[pos.id];
      onPage[a.id] = i;
      var b = el("button", "animal" + (pos.flip ? " flip" : ""));
      b.setAttribute("data-id", a.id);
      b.setAttribute("aria-label", a.name);
      b.style.cssText = "left:" + pos.x + "%;top:" + pos.y + "%;--s:" + pos.s + ";--d:-" + pos.d + "s";
      var s = el("span"); s.textContent = a.pic; b.appendChild(s);
      press(b, function () { speak(a.id); });
      pg.appendChild(b);
    });
    $("stage").insertBefore(pg, $("cameo"));
    pageEls.push(pg);
    $("dots").appendChild(el("i"));
  });

  ANIMALS.forEach(function (a) {
    var k = el("button", "key");
    k.setAttribute("aria-label", a.name);
    k.setAttribute("data-id", a.id);
    k.style.cssText = "--c:" + a.c + ";--cd:" + a.cd;
    var s = el("span"); s.textContent = a.pic; k.appendChild(s);
    press(k, function () { speak(a.id); });
    $("keys").appendChild(k);
    keys[a.id] = k;
  });

  // The arrows turn the page when a short press is let go on them: a hand resting on one, or a
  // finger dragged across, turns nothing. One turn at a time, so mashing can't flick through the book.
  var turnedAt = 0;
  function turn(dir) {
    var now = Date.now();
    if (now - turnedAt < 600) return;
    turnedAt = now; show(page + dir, dir);
  }
  function arrow(node, dir) {
    var downAt = 0, pid = null;
    function inside(x, y) { var r = node.getBoundingClientRect(); return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12; }
    function down(id) { downAt = Date.now(); pid = id; node.classList.add("down"); }
    function up(id, x, y) {
      if (pid !== id) return;
      pid = null; node.classList.remove("down");
      if (Date.now() - downAt < 1000 && inside(x, y)) turn(dir);
    }
    if (window.PointerEvent) {
      node.addEventListener("pointerdown", function (e) { e.preventDefault(); down(e.pointerId); });
      window.addEventListener("pointerup", function (e) { up(e.pointerId, e.clientX, e.clientY); });
      window.addEventListener("pointercancel", function (e) { if (pid === e.pointerId) { pid = null; node.classList.remove("down"); } });
    } else {
      node.addEventListener("touchstart", function (e) { e.preventDefault(); down(e.changedTouches[0].identifier); });
      window.addEventListener("touchend", function (e) { for (var i = 0; i < e.changedTouches.length; i++) up(e.changedTouches[i].identifier, e.changedTouches[i].clientX, e.changedTouches[i].clientY); });
      window.addEventListener("touchcancel", function () { pid = null; node.classList.remove("down"); });
    }
    node.addEventListener("click", function (e) { if (e.detail === 0) turn(dir); });
  }
  arrow($("prev"), -1);
  arrow($("next"), 1);

  // Swipes and drags turn nothing: only the arrows do. A touch that lands beside an animal or
  // between two buttons counts for the nearest one, and every touch leaves a ring where it landed.
  function nearest(nodes, x, y, reach) {
    var best = null, bd = reach;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      var dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom), d = Math.sqrt(dx * dx + dy * dy);
      if (d < bd) { bd = d; best = nodes[i]; }
    }
    return best;
  }
  function touched(target, x, y) {
    var r = el("div", "ripple"); r.style.left = x + "px"; r.style.top = y + "px";
    document.body.appendChild(r);
    setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 500);
    if (target.closest && target.closest(".animal, .key, .turn")) return;
    var hit = null;
    if ($("stage").contains(target)) hit = nearest(pageEls[page].querySelectorAll(".animal"), x, y, $("stage").clientHeight * .14);
    else if ($("module").contains(target)) hit = nearest($("keys").children, x, y, 60);
    if (hit) speak(hit.getAttribute("data-id"));
  }
  if (window.PointerEvent) document.addEventListener("pointerdown", function (e) { touched(e.target, e.clientX, e.clientY); });
  else document.addEventListener("touchstart", function (e) { for (var i = 0; i < e.changedTouches.length; i++) touched(e.target, e.changedTouches[i].clientX, e.changedTouches[i].clientY); });
  window.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });

  // Nothing here scrolls, zooms, selects or opens a menu.
  ["gesturestart", "gesturechange", "contextmenu", "dblclick"].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }); });
  document.addEventListener("touchmove", function (e) { e.preventDefault(); }, { passive: false });
  ["pointerdown", "touchstart", "touchend"].forEach(function (t) { window.addEventListener(t, function () { initAudio(); wake(); }, true); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });

  window.addEventListener("resize", layout);
  window.addEventListener("orientationchange", function () { setTimeout(layout, 250); });
  layout();
  show(0, 0);
  initAudio();

  // Keeps a copy for when there is no internet. Needs https, so a plain file or http page just skips it.
  if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost/.test(location.href) && !inline) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
