/* Animal sound book. Pages of animals on one side, a grid of sound buttons on the other.
   Tapping a button, or an animal on the page, plays that animal's recording.
   Plain ES5-style script so that an old hand-me-down iPad runs it. */
(function () {
  "use strict";

  // c / cd: the button's colour and its shaded side.
  // Everything that makes a sound, in any book. line: the words shown when it is not "The x says y!".
  var ALL = [
    { id: "cow",      name: "cow",      says: "Moo",              c: "#ff6b5e", cd: "#c9382c" },
    { id: "pig",      name: "pig",      says: "Oink",             c: "#ff8fc0", cd: "#d4558f" },
    { id: "sheep",    name: "sheep",    says: "Baa",              c: "#5cc8f0", cd: "#2590bd" },
    { id: "horse",    name: "horse",    says: "Neigh",            c: "#ffa53d", cd: "#cf7410" },
    { id: "rooster",  name: "rooster",  says: "Cock-a-doodle-doo", c: "#ff6b5e", cd: "#c9382c" },
    { id: "duck",     name: "duck",     says: "Quack",            c: "#5fd08a", cd: "#2a9c58" },
    { id: "goat",     name: "goat",     says: "Maa",              c: "#b78cf2", cd: "#8257c4" },
    { id: "frog",     name: "frog",     says: "Ribbit",           c: "#5cc8f0", cd: "#2590bd" },
    { id: "dog",      name: "dog",      says: "Woof",             c: "#ffa53d", cd: "#cf7410" },
    { id: "cat",      name: "cat",      says: "Meow",             c: "#b78cf2", cd: "#8257c4" },
    { id: "bird",     name: "bird",     says: "Tweet",            c: "#5fd08a", cd: "#2a9c58" },
    { id: "bee",      name: "bee",      says: "Bzzz",             c: "#ff8fc0", cd: "#d4558f" },
    { id: "lion",     name: "lion",     says: "Roar",             c: "#ffa53d", cd: "#cf7410" },
    { id: "elephant", name: "elephant", says: "Toot",             c: "#5cc8f0", cd: "#2590bd" },
    { id: "monkey",   name: "monkey",   says: "Ooh ooh",          c: "#ff6b5e", cd: "#c9382c" },
    { id: "owl",      name: "owl",      says: "Hoo hoo",          c: "#b78cf2", cd: "#8257c4" },
    { id: "wolf",     name: "wolf",     says: "Awoo",             c: "#5fd08a", cd: "#2a9c58" },
    // the winter book
    { id: "snowman",  name: "snowman",  says: "Hee hee",  line: "The snowman giggles, <b>Hee hee!</b>",   c: "#5cc8f0", cd: "#2590bd" },
    { id: "boots",    name: "boots",    says: "Crunch",   line: "Boots in the snow go <b>Crunch!</b>",    c: "#ffa53d", cd: "#cf7410" },
    { id: "wind",     name: "wind",     says: "Whoosh",   line: "The cold wind blows, <b>Whoosh!</b>",    c: "#b78cf2", cd: "#8257c4" },
    { id: "penguin",  name: "penguin",  says: "Squawk",                                                   c: "#ffa53d", cd: "#cf7410" },
    { id: "seal",     name: "seal",     says: "Arf arf",                                                  c: "#5cc8f0", cd: "#2590bd" },
    { id: "polarbear", name: "polar bear", says: "Grrr",                                              c: "#ff8fc0", cd: "#d4558f" },
    { id: "reindeer", name: "reindeer", says: "Jingle",   line: "The reindeer's bells go <b>Jingle!</b>", c: "#5fd08a", cd: "#2a9c58" },
    { id: "santa",    name: "Santa",    says: "Ho ho ho", line: "Santa says <b>Ho ho ho!</b>",            c: "#ff6b5e", cd: "#c9382c" },
    { id: "tree",     name: "tree",     says: "Twinkle",  line: "The tree lights go <b>Twinkle!</b>",     c: "#5fd08a", cd: "#2a9c58" },
    { id: "fire",     name: "fire",     says: "Crackle",  line: "The warm fire goes <b>Crackle!</b>",     c: "#ffa53d", cd: "#cf7410" },
    // the bird book
    { id: "robin",      name: "robin",      says: "Tweet tweet", c: "#ff8a5c", cd: "#d1602f" },
    { id: "dove",       name: "dove",       says: "Coo",         c: "#c9b8f0", cd: "#9379c9" },
    { id: "woodpecker", name: "woodpecker", says: "Rat-a-tat",   line: "The woodpecker goes <b>Rat-a-tat-tat!</b>", c: "#ff6b5e", cd: "#c9382c" },
    { id: "hen",        name: "hen",        says: "Cluck cluck", c: "#ffa53d", cd: "#cf7410" },
    { id: "chick",      name: "chick",      says: "Peep peep",   c: "#ffe27a", cd: "#d9b23a" },
    { id: "turkey",     name: "turkey",     says: "Gobble gobble", c: "#c98a5a", cd: "#9a5f34" },
    { id: "goose",      name: "goose",      says: "Honk",        c: "#7cc8f5", cd: "#3f95c9" },
    { id: "cuckoo",     name: "cuckoo",     says: "Cuckoo",      c: "#8fd66a", cd: "#5aa23a" },
    { id: "crow",       name: "crow",       says: "Caw caw",     c: "#8a90a5", cd: "#5d6378" },
    { id: "gull",       name: "seagull",    says: "Kee-ow",      c: "#5cc8f0", cd: "#2590bd" },
    { id: "parrot",     name: "parrot",     says: "Squawk",      c: "#ff6b8f", cd: "#d43f66" },
    { id: "peacock",    name: "peacock",    says: "May-awe",     line: "The peacock calls <b>May-awe!</b>", c: "#3fb5a0", cd: "#22876f" }
  ];

  // The pictures are drawn in art.js. On a page: x, y is where something stands, in % of the page;
  // s is its size, in % of the page's shorter side; d staggers its idle motion.
  function prop(name, x, y, s, style) { return '<i class="e" style="left:' + x + "%;top:" + y + "%;--s:" + s + ";" + (style || "") + '">' + ART.prop[name] + "</i>"; }
  // a character drawn as scenery: tiny and far away, or peeking from behind something. Not pressable.
  function pic(id, x, y, s, style) { return '<i class="e far-pic" style="left:' + x + "%;top:" + y + "%;--s:" + s + ";" + (style || "") + '">' + ART.pic[id] + "</i>"; }
  function hill(x, y, w, h, c, style) { return '<i class="hill" style="left:' + x + "%;top:" + y + "%;width:" + w + "%;height:" + h + "%;background:" + c + ";" + (style || "") + '"></i>'; }
  function ground(c, h) { return '<i class="ground" style="background:' + c + (h ? ";height:" + h + "%" : "") + '"></i>'; }
  var SNOW = '<i class="snow"></i><i class="snow far"></i>', STARS = '<i class="stars"></i>';

  var FARM_PAGES = [
    { words: "Good morning, farm!", sky: "sky-day",
      scene: prop("sun", 12, 16, 26) + prop("cloud", 52, 13, 22) + prop("cloud", 84, 26, 15, "animation-delay:-9s") +
             hill(-20, 38, 80, 60, "#8fd46a") + hill(45, 34, 85, 60, "#7cc95a") + prop("barn", 76, 36, 40) + prop("tree", 8, 40, 24) +
             ground("#6fbf4d") + '<i class="fence" style="top:50%"></i>' +
             prop("sunflower", 30, 50, 13) + prop("daisy", 46, 93, 9) + prop("grass", 92, 92, 10) + prop("grass", 8, 94, 10),
      animals: [ { id: "cow", x: 17, y: 76, s: 36, d: 0 }, { id: "horse", x: 50, y: 52, s: 34, d: .6 }, { id: "pig", x: 55, y: 84, s: 27, d: 1.1 }, { id: "sheep", x: 85, y: 70, s: 32, d: 1.7, f: 1 } ] },
    { words: "Splish, splash by the pond!", sky: "sky-pond",
      scene: prop("cloud", 18, 12, 22) + prop("cloud", 70, 18, 16, "animation-delay:-12s") +
             hill(-10, 36, 120, 60, "#8fd46a") + prop("tree", 90, 34, 28) + ground("#74c455") +
             '<i class="water" style="left:30%;top:58%;width:60%;height:36%"></i>' +
             prop("reeds", 34, 58, 14) + prop("reeds", 88, 64, 12, "animation-delay:-2s") + prop("flower", 8, 90, 10) + prop("fish", 78, 84, 8),
      animals: [ { id: "rooster", x: 16, y: 52, s: 36, d: .2 }, { id: "goat", x: 66, y: 42, s: 34, d: .9, f: 1 }, { id: "duck", x: 58, y: 74, s: 31, d: 1.4 }, { id: "frog", x: 22, y: 84, s: 24, d: .5 } ] },
    { words: "Who plays in the garden?", sky: "sky-day",
      scene: prop("sun", 88, 14, 24) + prop("cloud", 30, 12, 20) + prop("house", 22, 38, 44) + prop("tree", 86, 40, 34) +
             ground("#7ccf5c", 74) + '<i class="fence" style="top:50%;left:46%"></i>' +
             prop("tulip", 54, 56, 11) + prop("flower", 44, 92, 10) + prop("daisy", 92, 90, 10) + prop("grass", 10, 92, 10),
      animals: [ { id: "dog", x: 30, y: 76, s: 38, d: 0 }, { id: "cat", x: 70, y: 80, s: 34, d: .8, f: 1 }, { id: "bird", x: 86, y: 28, s: 19, d: 1.3, f: 1 }, { id: "bee", x: 58, y: 36, s: 15, d: .4 } ] },
    { words: "Far away, where it is hot…", sky: "sky-gold",
      scene: prop("sun", 50, 16, 28) + hill(-30, 40, 90, 50, "#e9b24f") + hill(40, 36, 100, 60, "#e2a640") + ground("#d99a35") +
             prop("palm", 10, 40, 40) + prop("palm", 92, 44, 32, "animation-delay:-2s") + prop("cactus", 48, 90, 12) + prop("grass", 90, 92, 9),
      animals: [ { id: "elephant", x: 25, y: 72, s: 44, d: 0 }, { id: "lion", x: 72, y: 78, s: 34, d: .7, f: 1 }, { id: "monkey", x: 78, y: 40, s: 22, d: 1.2 } ] },
    { words: "Shh… it is night time.", sky: "sky-night",
      scene: STARS + prop("moon", 86, 16, 24) + prop("star", 30, 12, 6) + prop("star", 58, 22, 4, "animation-delay:-1s") +
             hill(-20, 44, 90, 60, "#1f5a4a") + hill(40, 40, 90, 60, "#1a4f41") + ground("#17463a") +
             prop("pine", 14, 46, 40) + prop("pine", 36, 50, 24, "animation-delay:-2s") + prop("pine", 93, 54, 30, "animation-delay:-1s"),
      animals: [ { id: "owl", x: 16, y: 26, s: 22, d: .3 }, { id: "wolf", x: 62, y: 74, s: 38, d: 1 } ] }
  ];

  // A winter holiday story: snow at the playground, the icy pond, a polar bear, Santa, home by the fire.
  var WINTER_PAGES = [
    { words: "Snow day! Let's build a snowman.", sky: "sky-snow",
      scene: prop("cloud", 14, 12, 22) + prop("cloud", 70, 16, 16, "animation-delay:-10s") +
             hill(-20, 40, 80, 60, "#e9f4fb") + hill(42, 36, 90, 60, "#dcedf8") + prop("slide", 78, 40, 38) + prop("swing", 16, 38, 34) +
             ground("#fff") + prop("snowpine", 94, 58, 20) + prop("mitten", 44, 92, 8) + SNOW,
      animals: [ { id: "snowman", x: 48, y: 64, s: 36, d: 0 }, { id: "boots", x: 78, y: 84, s: 22, d: .8 }, { id: "wind", x: 20, y: 80, s: 26, d: 1.3 } ] },
    { words: "At the icy pond, friends slip and slide.", sky: "sky-snow",
      scene: hill(-10, 30, 60, 50, "#dcedf8") + prop("iceberg", 74, 30, 44) + ground("#fff") +
             '<i class="water" style="left:14%;top:56%;width:76%;height:40%;background:radial-gradient(ellipse at 50% 35%, #e3f6ff, #9fd8f2)"></i>' +
             prop("snowpine", 10, 42, 24) + prop("fish", 24, 88, 8) + SNOW,
      animals: [ { id: "penguin", x: 34, y: 70, s: 32, d: .2 }, { id: "seal", x: 68, y: 74, s: 34, d: .9, f: 1 } ] },
    { words: "Look! A polar bear comes out to play.", sky: "sky-dusk",
      scene: prop("moon", 14, 16, 22) + hill(-20, 42, 90, 60, "#d5e3f5") + hill(40, 38, 90, 60, "#b9cdea") + ground("#cfdff3") +
             prop("snowpine", 90, 42, 34) + prop("snowpine", 72, 48, 22, "animation-delay:-2s") + SNOW,
      animals: [ { id: "polarbear", x: 34, y: 72, s: 46, d: 0 }, { id: "owl", x: 88, y: 22, s: 18, d: .6 }, { id: "wolf", x: 74, y: 82, s: 31, d: 1.2, f: 1 } ] },
    { words: "Jingle, jingle! Who is flying by?", sky: "sky-night",
      scene: STARS + prop("moon", 86, 16, 22) + prop("star", 14, 12, 5) + prop("star", 46, 8, 4, "animation-delay:-1s") +
             hill(-20, 50, 90, 60, "#cfdcf3") + hill(40, 46, 90, 60, "#bccdeb") + ground("#e4ecfb", 60) +
             prop("cabin", 14, 64, 26) + prop("snowpine", 90, 68, 24) + prop("sleigh", 70, 60, 34) + prop("gift", 50, 90, 10) + SNOW,
      animals: [ { id: "reindeer", x: 32, y: 40, s: 36, d: .3, f: 1 }, { id: "santa", x: 68, y: 46, s: 30, d: 1 } ] },
    { words: "Warm and cozy. Happy holidays!", sky: "room",
      scene: '<i class="window" style="left:4%;top:7%"></i><i class="frame" style="left:4%;top:7%"></i><i class="hearth" style="left:56%;top:26%"></i><i class="floor"></i>' +
             prop("gift", 10, 90, 12) + prop("teddy", 30, 90, 12) + prop("stocking", 64, 22, 9) + prop("stocking", 88, 22, 9, "transform:translate(-50%,-50%) scaleX(-1)"),
      // the snowman stands outside, seen through the window: placed from the window's corner
      // (the window frame is at z-index 3; the tree, later on the page at the same level, stands in front of it)
      animals: [ { id: "snowman", s: 30, d: 1, css: "left:calc(4% + var(--u) * 20);top:calc(7% + var(--u) * 23.5)" }, { id: "tree", x: 49, y: 61, s: 46, d: 0, z: 3 }, { id: "fire", x: 76, y: 71, s: 30, d: .5 } ] }
  ];


  /* ---------- the storybooks ---------- */
  // Two stories written for the sound buttons: the text holds cues like [cow] where a sound belongs.
  // as: a sound that comes out of someone else on the page. far: a sound from a far-off spot (x, y %).
  var UP = "z-index:3", LEFT = "transform:translate(-50%,-50%) scaleX(-1)";
  function fence(top, left, style) { return '<i class="fence" style="top:' + top + "%;" + (left ? "left:" + left + "%;" : "") + (style || "") + '"></i>'; }
  function water(l, t, w, h, style) { return '<i class="water" style="left:' + l + "%;top:" + t + "%;width:" + w + "%;height:" + h + "%;" + (style || "") + '"></i>'; }
  var ICE = "background:radial-gradient(ellipse at 50% 35%, #e3f6ff, #9fd8f2)";
  var WINDOW = '<i class="window" style="left:4%;top:7%"></i><i class="frame" style="left:4%;top:7%"></i>';

  var ROOSTER_PAGES = [
    { text: "The sun is up! Rooster flaps his wings, opens his beak, and out comes... [cow]!", sky: "sky-day", as: { cow: "rooster" },
      scene: prop("sun", 88, 14, 24) + prop("cloud", 50, 12, 18) + hill(-20, 40, 80, 60, "#8fd46a") + hill(45, 36, 85, 60, "#7cc95a") + ground("#6fbf4d") +
             prop("barn", 17, 42, 46, UP) + fence(54, 30) + prop("sunflower", 90, 60, 12) + prop("grass", 12, 94, 10) + prop("daisy", 80, 92, 9),
      animals: [ { id: "cow", x: 38, y: 68, s: 34, d: .5, z: 5 }, { id: "rooster", x: 68, y: 44, s: 36, d: 0, f: 1, z: 4, air: 1 } ] },
    { text: "“That’s MY sound!” laughs Cow. Rooster tries again, and out comes... [pig]!", sky: "sky-day", as: { pig: "rooster" },
      scene: prop("cloud", 20, 12, 20) + hill(-20, 40, 80, 60, "#8fd46a") + hill(45, 36, 85, 60, "#7cc95a") + prop("barn", 84, 34, 36) + ground("#6fbf4d") +
             fence(60, 62, UP) + prop("grass", 8, 94, 10) + prop("flower", 44, 92, 9),
      animals: [ { id: "cow", x: 22, y: 72, s: 40, d: 0, z: 4 }, { id: "rooster", x: 50, y: 76, s: 30, d: .4, f: 1, z: 4 }, { id: "pig", x: 80, y: 66, s: 28, d: .9, f: 1, z: 4 } ] },
    { text: "“That’s MY sound!” laughs Pig. Rooster tries again, and out comes... [duck]!", sky: "sky-pond", as: { duck: "rooster" },
      scene: prop("cloud", 26, 12, 20) + hill(-10, 36, 120, 60, "#8fd46a") + prop("tree", 8, 34, 26) + ground("#74c455") + water(44, 56, 56, 40) + prop("reeds", 94, 60, 14) + prop("flower", 6, 92, 9),
      animals: [ { id: "pig", x: 18, y: 76, s: 34, d: 0 }, { id: "rooster", x: 43, y: 66, s: 30, d: .4, f: 1 }, { id: "duck", x: 74, y: 74, s: 24, d: .9, f: 1 } ] },
    { text: "“That’s MY sound!” laughs Duck. Rooster tries again, and out comes... [frog]!", sky: "sky-pond", as: { frog: "rooster" },
      scene: prop("cloud", 70, 12, 20) + hill(-10, 36, 120, 60, "#8fd46a") + ground("#74c455") + water(0, 56, 48, 40) + prop("reeds", 86, 74, 26, UP) + prop("daisy", 60, 93, 9) + prop("daisy", 70, 90, 8),
      animals: [ { id: "duck", x: 22, y: 74, s: 30, d: 0 }, { id: "rooster", x: 54, y: 66, s: 30, d: .4, f: 1 }, { id: "frog", x: 80, y: 76, s: 22, d: .9, z: 4 } ] },
    { text: "“That’s MY sound!” laughs Frog. Rooster tries again, and out comes... [dog]!", sky: "sky-pond", as: { dog: "rooster" },
      scene: prop("cloud", 30, 12, 20) + hill(-10, 36, 120, 60, "#8fd46a") + prop("house", 80, 30, 34) + ground("#74c455") + fence(50, 56) + water(-6, 66, 44, 36) + prop("reeds", 4, 62, 12),
      animals: [ { id: "frog", x: 18, y: 82, s: 26, d: 0 }, { id: "rooster", x: 46, y: 72, s: 30, d: .4, f: 1 }, { id: "dog", x: 80, y: 62, s: 22, d: .9, f: 1 } ] },
    { text: "“That’s MY sound!” laughs Dog. Poor Rooster sighs a tiny sigh, and out comes... [sheep]!", sky: "sky-day", as: { sheep: "rooster" },
      scene: prop("sun", 12, 14, 22) + prop("cloud", 56, 12, 18) + hill(-30, 40, 80, 60, "#8fd46a") + ground("#6fbf4d") + hill(52, 46, 70, 70, "#7cc95a", UP) + fence(56, 0, "right:62%") + prop("grass", 44, 94, 10),
      animals: [ { id: "dog", x: 20, y: 78, s: 36, d: 0, z: 4 }, { id: "rooster", x: 52, y: 80, s: 24, d: .4, z: 4 }, { id: "sheep", x: 82, y: 42, s: 28, d: .9, f: 1, z: 4 } ] },
    { text: "“That’s MY sound!” laughs Sheep, and Rooster laughs too. Little Bird sings [bird], then asks, “Rooster, what do YOU say?”", sky: "sky-day",
      scene: prop("cloud", 24, 12, 20) + hill(-20, 40, 80, 60, "#8fd46a") + hill(45, 36, 85, 60, "#7cc95a") + ground("#6fbf4d") + prop("tree", 84, 36, 50) + prop("tulip", 12, 90, 10) + prop("tulip", 68, 92, 9),
      animals: [ { id: "sheep", x: 28, y: 74, s: 36, d: 0 }, { id: "rooster", x: 52, y: 74, s: 30, d: .4 }, { id: "bird", x: 76, y: 44, s: 14, d: .9, f: 1, air: 1 } ] },
    { text: "Rooster takes a big, BIG breath, and out comes... [rooster]! “Hooray, THAT’S your sound!” cheer his friends.", sky: "sky-day",
      scene: prop("sun", 88, 14, 24) + prop("cloud", 50, 10, 16) + hill(-20, 40, 80, 60, "#8fd46a") + hill(45, 36, 85, 60, "#7cc95a") + ground("#6fbf4d") +
             prop("barn", 12, 38, 40) + fence(54, 26) + prop("sunflower", 94, 62, 11) + prop("daisy", 50, 94, 9),
      animals: [ { id: "rooster", x: 52, y: 42, s: 42, d: 0, f: 1, air: 1 }, { id: "cow", x: 22, y: 76, s: 36, d: .4 }, { id: "sheep", x: 80, y: 78, s: 32, d: .7, f: 1 }, { id: "bird", x: 74, y: 49, s: 13, d: 1, f: 1, air: 1 } ] },
    { text: "The moon comes up. Rooster yawns a big sleepy yawn, and out comes... [owl]!", sky: "sky-night", as: { owl: "rooster" },
      scene: STARS + prop("moon", 12, 16, 22) + prop("star", 86, 12, 5) + hill(-20, 44, 90, 60, "#1f5a4a") + hill(40, 40, 90, 60, "#1a4f41") + ground("#17463a") + prop("barn", 62, 44, 50, UP) + fence(62, 0, "right:60%"),
      animals: [ { id: "rooster", x: 22, y: 54, s: 32, d: 0, z: 4, air: 1 }, { id: "owl", x: 62, y: 20, s: 18, d: .6, air: 1 } ] },
    { text: "“Shh, that’s MY sound,” whispers Owl [owl]. Goodnight, silly Rooster, goodnight.", sky: "sky-night", end: 1,
      scene: STARS + prop("moon", 50, 14, 22) + prop("star", 14, 12, 5) + hill(-20, 44, 90, 60, "#1f5a4a") + hill(40, 40, 90, 60, "#1a4f41") + ground("#17463a") + prop("barn", 78, 46, 46) + fence(60, 0, "right:64%"),
      animals: [ { id: "owl", x: 20, y: 50, s: 30, d: 0, air: 1 }, { id: "rooster", x: 60, y: 76, s: 24, d: .6 } ] }
  ];

  // the far-off reindeer: scenery that can still be pressed, and that rings its own bells
  function antlers(x, y, s) { return pic("reindeer", x, y, s, LEFT).replace('class="e far-pic"', 'class="e far-pic" data-far="reindeer"'); }
  var PENGUIN_PAGES = [
    { text: "Far, far away, something goes... [reindeer] Little Penguin calls back [penguin], “I will find that jingle!”", sky: "sky-snow", far: { reindeer: [84, 34] },
      scene: prop("cloud", 60, 12, 18) + antlers(84, 37, 15) + hill(48, 42, 76, 50, "#c3dcf0") + prop("iceberg", 24, 34, 46) + ground("#fff") + water(30, 70, 70, 34, ICE) + SNOW,
      animals: [ { id: "penguin", x: 24, y: 64, s: 34, d: 0 } ] },
    { text: "Waddle, waddle, is that the jingle? [wind] No, it is the wind, blowing by!", sky: "sky-snow", far: { reindeer: [86, 30] },
      scene: prop("cloud", 70, 12, 16) + antlers(86, 35, 16) + hill(-20, 40, 80, 60, "#d3e6f5") + hill(42, 40, 90, 60, "#c3dcf0") + ground("#fff") + prop("snowpine", 92, 62, 22) + SNOW,
      animals: [ { id: "wind", x: 20, y: 60, s: 30, d: 0 }, { id: "penguin", x: 56, y: 72, s: 32, d: .5, f: 1 } ] },
    { text: "Waddle, waddle, is that the jingle? [seal] No, it is Seal, clapping hello!", sky: "sky-snow", far: { reindeer: [80, 28] },
      scene: prop("cloud", 30, 12, 18) + antlers(80, 35, 17) + hill(40, 40, 90, 50, "#c3dcf0") + ground("#fff") + prop("snowpine", 8, 44, 26) + water(40, 62, 62, 40, ICE) + prop("fish", 92, 70, 8) + SNOW,
      animals: [ { id: "penguin", x: 22, y: 70, s: 32, d: 0 }, { id: "seal", x: 68, y: 78, s: 34, d: .5, f: 1 } ] },
    { text: "Waddle, waddle, is that the jingle? [snowman] No, it is Snowman, giggling in the snow!", sky: "sky-snow", far: { reindeer: [88, 30] },
      scene: prop("cloud", 20, 12, 18) + prop("snowpine", 80, 36, 18) + antlers(88, 40, 15) + prop("snowpine", 96, 40, 20) + hill(-20, 42, 140, 60, "#e9f4fb") + ground("#fff") + prop("snowpine", 76, 62, 34, UP) + prop("snowpine", 42, 44, 22) + SNOW,
      animals: [ { id: "penguin", x: 20, y: 74, s: 32, d: 0, z: 4 }, { id: "snowman", x: 60, y: 66, s: 34, d: .5 } ] },
    { text: "Waddle, waddle, is that the jingle? [polarbear] No, it is Polar Bear, saying a big, friendly hello!", sky: "sky-dusk", far: { reindeer: [86, 26] },
      scene: prop("moon", 12, 14, 18) + antlers(84, 35, 18) + hill(40, 40, 90, 50, "#c3d3ee") + prop("snowpine", 96, 44, 22) + hill(-20, 42, 90, 60, "#d5e3f5") + ground("#cfdff3") + hill(36, 50, 84, 70, "#b9cdea", UP) + SNOW,
      animals: [ { id: "penguin", x: 20, y: 76, s: 36, d: 0, z: 4 }, { id: "polarbear", x: 66, y: 50, s: 34, d: .5, f: 1, z: 4 } ] },
    { text: "Shh... what is that? [boots] Big boots in the snow... it is Santa! [santa]", sky: "sky-dusk", far: { reindeer: [42, 30] },
      scene: prop("snowpine", 28, 40, 22) + antlers(42, 38, 19) + hill(-20, 44, 140, 60, "#d5e3f5") + ground("#cfdff3") + prop("snowpine", 97, 50, 30, UP) + prop("snowpine", 60, 48, 58, UP) + SNOW,
      animals: [ { id: "penguin", x: 18, y: 78, s: 26, d: 0, z: 4 }, { id: "santa", x: 82, y: 64, s: 32, d: .8, z: 4 }, { id: "boots", x: 58, y: 84, s: 22, d: .4, z: 4 } ] },
    { text: "Waddle, waddle, is THAT the jingle? [reindeer] Yes, yes, YES, it is Reindeer’s bells!", sky: "sky-dusk", big: 1,
      scene: prop("moon", 12, 14, 18) + hill(-20, 42, 90, 60, "#d5e3f5") + hill(40, 40, 90, 60, "#c6d8f0") + ground("#cfdff3") + prop("snowpine", 8, 46, 26) + prop("sleigh", 84, 50, 30) + prop("gift", 86, 44, 9) + SNOW,
      animals: [ { id: "reindeer", x: 50, y: 64, s: 46, d: 0, f: 1 }, { id: "penguin", x: 16, y: 80, s: 26, d: .5 }, { id: "santa", x: 86, y: 76, s: 26, d: .8 } ] },
    { text: "Little Penguin rides in Santa’s sleigh, over the hills to Santa’s house! [reindeer]", sky: "sky-night",
      scene: STARS + prop("moon", 12, 14, 20) + prop("star", 50, 10, 5) + hill(-20, 50, 90, 60, "#cfdcf3") + hill(40, 46, 90, 60, "#bccdeb") + prop("cabin", 88, 44, 16) + ground("#e4ecfb", 60) + prop("sleigh", 34, 70, 44, UP) + SNOW,
      animals: [ { id: "santa", x: 40, y: 56, s: 26, d: .3 }, { id: "penguin", x: 24, y: 60, s: 20, d: .6 }, { id: "reindeer", x: 72, y: 68, s: 36, d: 0, z: 4 } ] },
    { text: "In Santa’s cosy house, the fire goes... [fire] “Welcome, Little Penguin!” laughs Santa. [santa]", sky: "room", far: { reindeer: [20, 20] },
      scene: WINDOW + '<i class="hearth" style="left:56%;top:26%"></i><i class="floor"></i>' + prop("stocking", 64, 22, 9) + prop("stocking", 88, 22, 9, LEFT) + prop("gift", 8, 90, 10),
      animals: [ { id: "penguin", x: 26, y: 74, s: 30, d: 0, z: 4 }, { id: "santa", x: 50, y: 68, s: 34, d: .4, z: 4 }, { id: "fire", x: 78, y: 71, s: 30, d: .7 } ] },
    { text: "Little Penguin found the jingle, and a warm place to sleep. The tree twinkles goodnight. [tree]", sky: "room", far: { reindeer: [20, 20] }, end: 1,
      scene: WINDOW + '<i class="hearth" style="left:56%;top:26%"></i><i class="floor"></i>' + prop("stocking", 64, 22, 9) + prop("teddy", 30, 88, 10, "z-index:5"),
      animals: [ { id: "santa", x: 28, y: 64, s: 30, d: .4, z: 4 }, { id: "penguin", x: 16, y: 80, s: 24, d: 0, z: 4 }, { id: "tree", x: 50, y: 60, s: 46, d: .2, z: 4 }, { id: "fire", x: 80, y: 74, s: 24, d: .7 } ] }
  ];

  // Birds: the garden, the farm, the pond, the woods, the seaside, the jungle, and the owl at night.
  var SAND = "#f2d38a";
  var BIRD_PAGES = [
    { words: "Tweet! Who is singing in the garden?", sky: "sky-day",
      scene: prop("sun", 12, 14, 20) + prop("cloud", 52, 12, 18) + prop("house", 26, 40, 36) + ground("#7ccf5c", 74) + '<i class="fence" style="top:52%;left:46%;right:28%"></i>' +
             prop("tree", 86, 36, 54) + prop("flower", 46, 92, 9) + prop("tulip", 10, 90, 10) + prop("daisy", 62, 90, 9),
      animals: [ { id: "robin", x: 54, y: 46, s: 22, d: 0, air: 1, z: 4 }, { id: "dove", x: 26, y: 15, s: 20, d: .6, air: 1 }, { id: "woodpecker", x: 82, y: 48, s: 30, d: 1.1, air: 1 } ] },
    { words: "Cluck, cluck! Who lives on the farm?", sky: "sky-day",
      scene: prop("cloud", 30, 12, 18) + hill(-20, 38, 80, 60, "#8fd46a") + hill(45, 34, 85, 60, "#7cc95a") + prop("barn", 82, 38, 40) + ground("#6fbf4d") + prop("grass", 8, 94, 10) + prop("sunflower", 94, 66, 11),
      animals: [ { id: "hen", x: 22, y: 74, s: 30, d: 0 }, { id: "chick", x: 40, y: 86, s: 14, d: .4, z: 4 }, { id: "rooster", x: 58, y: 64, s: 30, d: .8, f: 1 }, { id: "turkey", x: 80, y: 80, s: 32, d: 1.2, f: 1, z: 4 } ] },
    { words: "Splish, splash! Who swims in the pond?", sky: "sky-pond",
      scene: prop("cloud", 70, 12, 18) + hill(-10, 36, 120, 60, "#8fd46a") + prop("tree", 8, 34, 30) + ground("#74c455") + water(28, 58, 64, 38) +
             prop("reeds", 30, 60, 14) + prop("reeds", 92, 64, 12, "animation-delay:-2s") + prop("flower", 10, 90, 10),
      animals: [ { id: "duck", x: 46, y: 76, s: 28, d: 0 }, { id: "goose", x: 74, y: 66, s: 34, d: .6, f: 1 } ] },
    { words: "Cuckoo! Who calls in the woods?", sky: "sky-day",
      scene: prop("cloud", 50, 10, 16) + hill(-20, 40, 140, 60, "#6fae4d") + ground("#5f9e45") + prop("pine", 10, 40, 46) + prop("pine", 30, 46, 30, "animation-delay:-2s") +
             prop("pine", 92, 40, 46, "animation-delay:-1s") + prop("pine", 72, 48, 28) + prop("grass", 50, 94, 10),
      animals: [ { id: "cuckoo", x: 36, y: 58, s: 26, d: 0, air: 1, z: 4 }, { id: "crow", x: 66, y: 76, s: 30, d: .6, f: 1 } ] },
    { words: "Kee-ow! Who flies by the sea?", sky: "sky-pond",
      scene: prop("sun", 84, 14, 20) + prop("cloud", 24, 12, 18) + water(-5, 44, 110, 30, "border-radius:0;background:linear-gradient(#4aa8e0,#2f86c4)") + ground(SAND, 48) + prop("fish", 72, 52, 8),
      animals: [ { id: "gull", x: 40, y: 72, s: 36, d: 0 } ] },
    { words: "Squawk! Who is hiding in the jungle?", sky: "sky-gold",
      scene: prop("sun", 50, 14, 22) + hill(-30, 40, 90, 50, "#5fae4a") + hill(40, 36, 100, 60, "#4f9e3e") + ground("#4a9a3a") +
             prop("palm", 10, 40, 40) + prop("palm", 92, 44, 34, "animation-delay:-2s") + prop("flower", 50, 92, 10),
      animals: [ { id: "parrot", x: 24, y: 40, s: 24, d: 0, air: 1, z: 4 }, { id: "peacock", x: 60, y: 70, s: 44, d: .6, f: 1 } ] },
    { words: "Shh... who is awake at night?", sky: "sky-night",
      scene: STARS + prop("moon", 84, 16, 24) + prop("star", 30, 12, 6) + prop("star", 58, 22, 4, "animation-delay:-1s") +
             hill(-20, 44, 90, 60, "#1f5a4a") + hill(40, 40, 90, 60, "#1a4f41") + ground("#17463a") + prop("pine", 86, 48, 40),
      animals: [ { id: "owl", x: 40, y: 56, s: 36, d: 0 } ] }
  ];

  // module: the colour of the plastic sound module and its shaded side.
  var BOOKS = [
    { id: "animals", title: "Animal sounds", cover: ["cow", "lion", "frog"], sky: "sky-day", module: ["#ffc83a", "#d98f00", "#8a5a00"], pages: FARM_PAGES,
      keys: ["cow", "pig", "sheep", "horse", "rooster", "duck", "goat", "frog", "dog", "cat", "bird", "bee", "lion", "elephant", "monkey", "owl", "wolf"] },
    { id: "winter", title: "Winter holiday", cover: ["snowman", "penguin", "santa"], sky: "sky-snow", module: ["#f0584c", "#b3312a", "#7a1c17"], pages: WINTER_PAGES,
      keys: ["snowman", "boots", "wind", "penguin", "seal", "polarbear", "owl", "wolf", "reindeer", "santa", "tree", "fire"] },
    { id: "birds", title: "Bird sounds", cover: ["robin", "parrot", "owl"], sky: "sky-day", module: ["#3fb5a0", "#22876f", "#14574a"], pages: BIRD_PAGES,
      keys: ["robin", "dove", "woodpecker", "hen", "chick", "rooster", "turkey", "duck", "goose", "cuckoo", "crow", "gull", "parrot", "peacock", "owl"] },
    // The storybooks. grid: [columns when wide, columns when tall]; flow "column" fills the wide grid downwards,
    // so the same pairs of buttons stay neighbours either way. colors: a button's colour in this book.
    { id: "rooster", title: "Silly Rooster", kind: "A story", cover: ["cow", "rooster", "pig"], sky: "sky-day", module: ["#62c370", "#2f8f45", "#1d5c2b"], pages: ROOSTER_PAGES, grid: [3, 3],
      keys: ["bird", "rooster", "owl", "frog", "dog", "sheep", "cow", "pig", "duck"],
      colors: { rooster: ["#ffc83a", "#d98f00"], owl: ["#3f51b5", "#283593"], bird: ["#7cc8f5", "#3f95c9"], frog: ["#8fd66a", "#5aa23a"], dog: ["#f2b27a", "#c98344"], sheep: ["#c9b8f0", "#9379c9"], cow: ["#ff9a8f", "#d9695c"], pig: ["#ffa9c4", "#e0719a"], duck: ["#ffe27a", "#d9b23a"] } },
    { id: "penguin", title: "Little Penguin and the Jingle", kind: "A story", cover: ["santa", "penguin", "reindeer"], sky: "sky-snow", module: ["#4aa3e0", "#2573ad", "#164a73"], pages: PENGUIN_PAGES, grid: [2, 5], flow: "column",
      keys: ["reindeer", "boots", "santa", "fire", "tree", "penguin", "wind", "seal", "snowman", "polarbear"],
      colors: { reindeer: ["#e2372f", "#a81f19"], boots: ["#ff8a5c", "#d1602f"], santa: ["#ff6b5e", "#c9382c"], fire: ["#ffa53d", "#cf7410"], tree: ["#ffb84d", "#d98a1a"],
                penguin: ["#8fd0f5", "#4f9ccc"], wind: ["#b5e0fa", "#78b3d9"], seal: ["#9fc5ee", "#6592c9"], snowman: ["#c2e6fb", "#84badb"], polarbear: ["#a9d3f2", "#6ea3cf"] } }
  ];
  var ANIMALS = [], PAGES = [], book = null;
  // What a button shows behind its picture: a little scene, never plain white, so the white
  // animals (sheep, cow, snowman, polar bear) stand out. Each book has one; a few animals differ.
  var MEADOW = "linear-gradient(#7cc8ff 0, #b5e2ff 60%, #74c455 60%, #5fb043 100%)",
      POND = "linear-gradient(#8fd6f5, #58b4e0)", SUNNY = "linear-gradient(#ffd98a 0, #ffc46b 60%, #d99a35 60%)",
      SANDS = "linear-gradient(#8fd0ff 0, #c4e8ff 60%, #e2a640 60%)", NIGHT = "linear-gradient(#1c245c 0, #33407f 62%, #1f5a4a 62%)",
      DUSK = "linear-gradient(#4f66b8 0, #7f97d8 62%, #c3d3ee 62%)", GLOW = "linear-gradient(#ffb07a 0, #ff8fa8 62%, #eaf2fb 62%)", HEARTH = "linear-gradient(#3a241c, #2b1a14)";
  var SCENE = { animals: MEADOW, winter: DUSK, rooster: MEADOW, penguin: DUSK, birds: MEADOW };
  var BEHIND = { frog: POND, bird: SUNNY, elephant: SANDS, lion: SANDS, monkey: SANDS, owl: NIGHT, wolf: NIGHT, fire: HEARTH, seal: GLOW,
    gull: POND, parrot: SANDS, peacock: SANDS, goose: POND, crow: MEADOW };

  function $(id) { return document.getElementById(id); }
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }

  // ANIMAL_SOUNDS, when a page defines it, holds the recordings as data: URLs (the one-file build).
  var inline = window.ANIMAL_SOUNDS || null;
  var byId = {}, keys = {}, onPage = {}, pageEls = [], page = 0;
  ALL.forEach(function (a) { byId[a.id] = a; });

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
      buffers[id] = buf; env[id] = envelope(buf);
      if (wanted === id) { wanted = null; start(id, 1); }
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
    ALL.forEach(function (a) { load(a.id); });
  }
  // Safari only lets sound start from inside a touch, and suspends it again after a phone call or a
  // switch of apps, so every touch wakes it. Coming back to the app it can also hand back sound that is
  // "interrupted", closed, or running with a clock that never moves, and then waking it does nothing:
  // the app would stay silent until it was closed and reopened. So sound found in any of those states
  // is replaced by a fresh one (the recordings already loaded are kept and work in the new one).
  var broken = false;
  function rebuild() {
    var old = ctx;
    if (playing) { var p = playing; playing = null; try { p.src.onended = null; } catch (e) {} quiet(p.id); }
    try { ctx = new AC(); } catch (e) { return; }
    broken = false;
    try { if (old && old.state !== "closed" && old.close) old.close(); } catch (e) {}
  }
  function ensure() { if (ctx && (broken || ctx.state === "closed" || ctx.state === "interrupted")) rebuild(); }
  function wake() {
    if (!ctx) return;
    ensure();
    if (ctx.state !== "running" && ctx.resume) { try { var r = ctx.resume(); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
  }
  // back from the background: if the sound is not running, or its clock is stuck, replace it at the next touch
  document.addEventListener("visibilitychange", function () {
    if (document.hidden || !ctx) return;
    if (ctx.state !== "running") { broken = true; return; }
    var c = ctx, t0 = c.currentTime;
    setTimeout(function () { if (ctx === c && c.currentTime === t0) broken = true; }, 500);
  });
  window.addEventListener("pageshow", function (e) { if (e.persisted && ctx) broken = true; });

  function stop() {
    if (!playing) return;
    var p = playing; playing = null;
    p.src.onended = null;
    // a short fade, so a sound cut off by the next one slides away instead of clicking off
    try { p.gain.gain.setValueAtTime(p.vol, ctx.currentTime); p.gain.gain.linearRampToValueAtTime(0, ctx.currentTime + .15); p.src.stop(ctx.currentTime + .16); } catch (e) {}
    endedAt = Date.now();
    quiet(p.id);
  }
  function start(id, vol, again) {
    try { begin(id, vol); }
    catch (e) { if (again) return; broken = true; rebuild(); start(id, vol, true); }
  }
  function begin(id, vol) {
    var src = ctx.createBufferSource(), gain = ctx.createGain();
    src.buffer = buffers[id]; src.connect(gain); gain.connect(ctx.destination);
    gain.gain.value = vol;
    var me = { id: id, src: src, gain: gain, vol: vol, at: ctx.currentTime };
    src.onended = function () { if (playing === me) { playing = null; endedAt = Date.now(); quiet(id); } };
    playing = me;
    src.start(0);
  }

  /* ---------- acting ---------- */
  // The drawings are jointed (art.js). While a sound plays, each joint is posed from two numbers:
  // a, which eases to 1 while the animal is sounding and back to 0 after, and v, the loudness of
  // the recording at this instant. So a jaw opens on each bark and a howl holds the head up.
  var env = {}, acts = [], raf = 0, lastTick = 0;
  function envelope(buf) {
    var d = buf.getChannelData(0), n = Math.max(1, Math.floor(buf.sampleRate / 60)), out = [], top = 0, i, j;
    for (i = 0; i + n <= d.length; i += n) { var s = 0; for (j = i; j < i + n; j += 4) s += d[j] * d[j]; s = Math.sqrt(s / (n / 4)); out.push(s); if (s > top) top = s; }
    for (i = 0; i < out.length; i++) out[i] = Math.min(1, Math.pow(out[i] / (top * .8 || 1), .7));
    var soft = [];                                        // average over about a twelfth of a second, so flutter in the recording does not show
    for (i = 0; i < out.length; i++) { var sum = 0, c = 0; for (j = i - 2; j <= i + 2; j++) if (out[j] != null) { sum += out[j]; c++; } soft.push(sum / c < .12 ? 0 : sum / c); }
    return soft;
  }
  function act(node, id) {
    for (var i = acts.length - 1; i >= 0; i--) if (acts[i].node === node) { ART.rest(acts[i].parts); acts.splice(i, 1); }
    node.classList.add("act");
    acts.push({ node: node, id: id, parts: ART.rigOf(node), a: 0, v: 0, u: 0, t0: Date.now() });
    if (!raf) { lastTick = Date.now(); raf = requestAnimationFrame(tick); }
  }
  var heardAt = 0, heardTime = -1;
  function tick() {
    var now = Date.now(), dt = Math.min(.1, (now - lastTick) / 1000); lastTick = now;
    if (playing) {                                        // the sound must be moving: if the iPad paused it, or it ran past its end, stop
      if (ctx.currentTime !== heardTime) { heardTime = ctx.currentTime; heardAt = now; }
      else if (now - heardAt > 1200) { broken = true; stop(); }
      if (playing && ctx.currentTime - playing.at > playing.src.buffer.duration + .5) stop();
    } else heardAt = now;
    for (var i = acts.length - 1; i >= 0; i--) {
      var m = acts[i], live = (playing && playing.id === m.id) || wanted === m.id, t = (now - m.t0) / 1000, tv = 0;
      if (live && playing && env[m.id]) tv = env[m.id][Math.floor((ctx.currentTime - playing.at) * 60)] || 0;
      else if (live) tv = .5 + .5 * Math.sin(t * 7);                       // no sound (yet): mime it
      m.a += ((live ? 1 : 0) - m.a) * (1 - Math.exp(-dt * (live ? 7 : 4.5)));
      m.v += (tv - m.v) * (1 - Math.exp(-dt * (tv > m.v ? 26 : 11)));      // mouths: quick to open, slower to close
      m.u += (tv - m.u) * (1 - Math.exp(-dt * (tv > m.u ? 9 : 3.5)));      // bodies: swell and settle
      if (!live && m.a < .01) { ART.rest(m.parts); m.node.classList.remove("act"); acts.splice(i, 1); }
      else ART.pose(m.parts, m.a, m.v, t, m.u);
    }
    raf = acts.length ? requestAnimationFrame(tick) : 0;
  }

  /* ---------- an animal speaks ---------- */
  // Calm for grown-up ears, however the buttons are mashed:
  // - a sound that is playing finishes when its own button or picture is pressed again;
  // - a different sound can only cut in once the playing one has had half a second (or has
  //   finished, if it is shorter), so mashing two buttons can't make a stutter of half-sounds;
  // - the same sound again needs a short breath after it ends;
  // - the same sound over and over gets a little softer each time, down to about half, and is back
  //   to full as soon as another sound is played or there is a few seconds' pause.
  var bubbleTimer = 0, lastAt = 0, lastId = null, endedAt = 0, streak = 0;
  var HOLD = 500, BREATH = 400, RESET = 6000;
  // On a story page where someone has borrowed a sound (the rooster who moos), pressing them plays that sound.
  function voice(id) {
    var as = PAGES[page] && PAGES[page].as;
    if (as) for (var k in as) if (as[k] === id) return k;
    return id;
  }
  // true when the calm rules below would ignore a press of id right now
  function refused(id) {
    var now = Date.now();
    var busy = playing ? playing.id : (wanted && now - lastAt < 1200 ? wanted : null);
    if (busy) {
      if (busy === id) return true;
      var len = playing && buffers[busy] ? buffers[busy].duration * 1000 : 1200;
      return now - lastAt < Math.min(len, HOLD);
    }
    return now - lastAt < 250 || (id === lastId && now - endedAt < BREATH);
  }
  // The grid is what a small child presses, so a button also turns the book: it plays on the page where
  // that animal is, the open page if it is there, else the next page that has it (in a story, the next
  // page whose words or pictures have it). A page turn waits a second after the last sound started, so
  // mashing the grid can't flick through the book. Only an animal on no page at all pops up from below.
  var JUMP = 1000;
  function pageHas(n, id) {
    var pg = PAGES[n];
    if (pg.animals.some(function (a) { return a.id === id; })) return true;
    if (pg.as && pg.as[id]) return true;
    if (pg.far && pg.far[id]) return true;
    return !!pg.text && pg.text.indexOf("[" + id + "]") >= 0;
  }
  function pageFor(id) {
    if (pageHas(page, id)) return page;
    for (var k = 1; k < PAGES.length; k++) { var n = (page + k) % PAGES.length; if (pageHas(n, id)) return n; }
    return null;
  }
  function playKey(id) {
    var h = pageFor(id);
    if (h != null && h !== page) {
      if (refused(id) || Date.now() - lastAt < JUMP) return;
      show(h, h > page ? 1 : -1);
    }
    speak(id);
  }
  function speak(id) {
    var a = byId[id]; if (!a) return;
    var now = Date.now();
    if (refused(id)) return;
    streak = id === lastId && now - Math.max(endedAt, lastAt) < RESET ? streak + 1 : 0;
    lastAt = now; lastId = id;
    initAudio(); wake(); stop(); ensure();
    wanted = null;
    if (ctx && buffers[id]) start(id, Math.max(.5, 1 - streak * .12));
    else { wanted = id; setTimeout(function () { if (!playing || playing.id !== id) quiet(id); }, 1600); }   // no sound (yet): still act it out

    if (!keys[id]) return;
    keys[id].classList.add("on"); act(keys[id], id);
    var pg = PAGES[page], words = $("words");
    if (pg.text) cuePressed(id);
    else {
      words.innerHTML = a.line || "The " + a.name + " says <b>" + a.says + "!</b>";
      words.classList.remove("pop"); void words.offsetWidth; words.classList.add("pop");
    }

    var stage = $("stage"), sr = stage.getBoundingClientRect(), bubble = $("bubble"), cameo = $("cameo");
    // In a story a sound can come out of someone else (the rooster who moos), or from far away.
    var star = pageEls[page].querySelector('[data-id="' + ((pg.as && pg.as[id]) || id) + '"]'), far = pg.far && pg.far[id];
    var x, y;
    var away = far && pageEls[page].querySelector('[data-far="' + id + '"]');
    if (away) {                                            // the far-off one is in the picture: it acts and the bubble sits over it
      act(away, id);
      var fr = away.getBoundingClientRect();
      x = fr.left + fr.width / 2 - sr.left; y = fr.top - sr.top;
      cameo.classList.remove("show");
    }
    else if (far) { x = sr.width * far[0] / 100; y = sr.height * far[1] / 100; cameo.classList.remove("show"); }
    else if (star) {
      star.classList.add("sing"); act(star, id);
      var r = star.getBoundingClientRect();
      x = r.left + r.width / 2 - sr.left; y = r.top - sr.top;
      cameo.classList.remove("show");
    } else {                                              // not on this page: it pops up from the bottom
      cameo.firstChild.innerHTML = ART.pic[a.id];
      cameo.classList.add("show"); act(cameo, id);
      x = sr.width / 2; y = sr.height * .5;
    }
    bubble.textContent = a.says + "!";
    if (pg.text) {                                         // in a story the bubble also shows whose sound it is
      var face = el("span", "face"); face.innerHTML = ART.pic[id]; face.style.background = backdrop(id);
      bubble.insertBefore(face, bubble.firstChild);
    }
    var half = bubble.offsetWidth / 2 + 10;
    bubble.style.left = Math.max(half, Math.min(sr.width - half, x)) + "px";
    bubble.style.top = Math.max(bubble.offsetHeight + 16, y - 6) + "px";
    bubble.classList.add("show");
    clearTimeout(bubbleTimer);
  }
  function quiet(id) {
    if (keys[id]) keys[id].classList.remove("on");
    var star = document.querySelectorAll(".animal.sing");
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
    document.body.classList.toggle("story", !!PAGES[n].text);
    $("end").classList.remove("show");
    if (PAGES[n].text) tell(PAGES[n]); else { cues = []; $("words").textContent = PAGES[n].words; mark(); }
    var dots = $("dots").children;
    for (var i = 0; i < dots.length; i++) dots[i].className = i === n ? "on" : "";
    ANIMALS.forEach(function (a) { keys[a.id].classList.toggle("here", !PAGES[n].text && onPage[a.id] === n); });
  }

  /* ---------- story pages ---------- */
  // A story page's text holds cues like [cow]: a little picture of that sound's button, set in the
  // sentence where the sound belongs. The cue whose turn it is pulses, and so does its button; when
  // the child presses it the cue is ticked off and the next one takes its turn. After the last, the
  // arrow to the next page pulses. Every button still works at any time: nothing is ever locked.
  var cues = [], at = 0;
  function backdrop(id) { return BEHIND[id] || SCENE[book.id] || MEADOW; }
  function tell(pg) {
    var words = $("words"), parts = pg.text.split(/\[(\w+)\]/);
    words.innerHTML = ""; cues = []; at = 0;
    parts.forEach(function (part, i) {
      if (i % 2 === 0) { if (part) words.appendChild(document.createTextNode(part)); return; }
      var c = el("button", "cue"), s = el("span");
      c.setAttribute("aria-label", byId[part].name); c.setAttribute("data-id", part);
      s.innerHTML = ART.pic[part]; s.style.background = backdrop(part); c.appendChild(s);
      press(c, function () { speak(part); });
      words.appendChild(c); cues.push({ id: part, el: c });
    });
    mark();
  }
  function mark() {
    var want = cues[at] ? cues[at].id : null;
    cues.forEach(function (c, i) { c.el.className = "cue" + (i < at ? " done" : i === at ? " next" : ""); });
    ANIMALS.forEach(function (a) { if (keys[a.id]) keys[a.id].classList.toggle("next", a.id === want); });
    $("next").classList.toggle("go", cues.length > 0 && !want && !PAGES[page].end);
  }
  function cuePressed(id) {
    if (!cues[at] || cues[at].id !== id) return;
    at++; mark();
    if (at === cues.length) { if (PAGES[page].end) $("end").classList.add("show"); else sparkle(PAGES[page].big ? 22 : 10); }
  }
  // the page's last sound is done: a few stars fly up from the middle of the picture
  function sparkle(n) {
    var stage = $("stage");
    for (var i = 0; i < n; i++) {
      var s = el("i", "confetti"), a = Math.random() * 6.283, d = 18 + Math.random() * 26;
      s.style.cssText = "--dx:" + (Math.cos(a) * d).toFixed(1) + ";--dy:" + (Math.sin(a) * d - 14).toFixed(1) + ";animation-delay:" + (Math.random() * .18).toFixed(2) + "s;background:" + ["#ffd23e", "#ff8fc0", "#7fd6f5", "#fff"][i % 4];
      stage.appendChild(s);
      (function (s) { setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 1500); })(s);
    }
  }

  /* ---------- sizes ---------- */
  function layout() {
    var w = window.innerWidth, h = window.innerHeight, tall = h > w * 1.05, n = ANIMALS.length || 1;
    document.body.classList.toggle("tall", tall);
    // The grid of buttons takes about a third of the screen; pick the column count that gives the biggest buttons.
    var boxW = tall ? w - 44 : w * .36, boxH = tall ? h * .36 : h - 70 - Math.min(w * .05, 60), best = 0, cols = 1;
    for (var c = 1; c <= n; c++) {
      var rows = Math.ceil(n / c), b = Math.min(boxW / (c * 1.16), boxH / (rows * 1.16));
      if (b > best) { best = b; cols = c; }
    }
    var flow = "";
    if (book && book.grid) {                               // a storybook fixes its grid, so buttons keep their neighbours
      cols = book.grid[tall ? 1 : 0];
      var rws = Math.ceil(n / cols);
      best = Math.min(boxW / (cols * 1.16), boxH / (rws * 1.16));
      if (book.flow === "column" && !tall) flow = rws;
    }
    var root = document.documentElement.style;
    root.setProperty("--b", Math.floor(Math.min(best, 150)) + "px");
    root.setProperty("--cols", cols);
    $("keys").style.gridAutoFlow = flow ? "column" : "";
    $("keys").style.gridTemplateRows = flow ? "repeat(" + flow + ", var(--b))" : "";
    $("keys").style.gridTemplateColumns = flow ? "none" : "";
    $("keys").style.gridAutoColumns = flow ? "var(--b)" : "";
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
    node.addEventListener("click", function (e) { if (e.detail === 0) fn(e); });   // keyboard and switch access
  }

  ["pointerup", "pointercancel", "touchend", "touchcancel", "blur"].forEach(function (t) {
    window.addEventListener(t, function () {
      var d = document.querySelectorAll(".animal.down, .key.down");
      for (var i = 0; i < d.length; i++) d[i].classList.remove("down");
    });
  });

  /* ---------- books ---------- */
  function open(b) {
    stop(); wanted = null;
    book = b; PAGES = b.pages; ANIMALS = b.keys.map(function (id) { return byId[id]; });
    pageEls.forEach(function (p) { p.parentNode.removeChild(p); });
    pageEls = []; keys = {}; onPage = {};
    $("dots").innerHTML = ""; $("keys").innerHTML = "";
    var root = document.documentElement.style;
    root.setProperty("--module", b.module[0]); root.setProperty("--module-edge", b.module[1]); root.setProperty("--hole", b.module[2]);

  PAGES.forEach(function (p, i) {
    var pg = el("div", "page");
    pg.innerHTML = p.scene;
    p.animals.forEach(function (pos) {
      var a = byId[pos.id];
      if (!(a.id in onPage) && !p.text) onPage[a.id] = i;
      var b = el("button", "animal");
      b.setAttribute("data-id", a.id);
      b.setAttribute("aria-label", a.name);
      if (pos.f) b.className += " flip";
      if (pos.air) b.className += " perch";
      b.style.cssText = (pos.css || "left:" + pos.x + "%;top:" + pos.y + "%") + ";--s:" + pos.s + ";--d:-" + pos.d + "s" + (pos.z ? ";z-index:" + pos.z : "");
      var s = el("span"); s.innerHTML = ART.pic[a.id]; b.appendChild(s);
      press(b, function () { speak(voice(a.id)); });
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
    var col = (b.colors && b.colors[a.id]) || [a.c, a.cd];
    k.style.cssText = "--c:" + col[0] + ";--cd:" + col[1];
    var s = el("span"); s.innerHTML = ART.pic[a.id]; k.appendChild(s);
    s.style.background = BEHIND[a.id] || SCENE[book.id];
    press(k, function () { playKey(a.id); });
    $("keys").appendChild(k);
    keys[a.id] = k;
  });

    document.body.classList.remove("shelf");
    try { localStorage.setItem("soundbook", b.id); } catch (e) {}
    layout();
    show(0, 0);
  }

  // The shelf: one big cover per book. A cover opens when a short press is let go on it.
  function shelf() {
    stop(); wanted = null;
    document.body.classList.add("shelf");
    try { localStorage.removeItem("soundbook"); } catch (e) {}
  }
  BOOKS.forEach(function (b) {
    var c = el("button", "cover " + b.sky);
    c.setAttribute("aria-label", b.title);
    c.innerHTML = '<span class="pics">' + b.cover.map(function (id) { return "<span>" + ART.pic[id] + "</span>"; }).join("") + '</span><span class="title">' + b.title + "</span>" + (b.kind ? '<span class="kind">' + b.kind + "</span>" : "");
    c.style.setProperty("--spine", b.module[0]);
    tap(c, function () { open(b); });
    $("covers").appendChild(c);
  });
  document.documentElement.style.setProperty("--books", BOOKS.length);

  // The arrows turn the page when a short press is let go on them: a hand resting on one, or a
  // finger dragged across, turns nothing. One turn at a time, so mashing can't flick through the book.
  var turnedAt = 0;
  function turn(dir) {
    var now = Date.now();
    if (now - turnedAt < 600) return;
    turnedAt = now; show(page + dir, dir);
  }
  function tap(node, fn) {
    var downAt = 0, pid = null;
    function inside(x, y) { var r = node.getBoundingClientRect(); return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12; }
    function down(id) { downAt = Date.now(); pid = id; node.classList.add("down"); }
    function up(id, x, y) {
      if (pid !== id) return;
      pid = null; node.classList.remove("down");
      if (Date.now() - downAt < 1000 && inside(x, y)) fn();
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
    node.addEventListener("click", function (e) { if (e.detail === 0) fn(); });
  }
  tap($("prev"), function () { turn(-1); });
  tap($("next"), function () { turn(1); });

  // Back to the shelf takes a finger held on the books button for a second: a stray tap won't
  // close the book.
  (function () {
    var node = $("books"), timer = 0;
    function down(e) { e.preventDefault(); node.classList.add("holding"); clearTimeout(timer); timer = setTimeout(function () { node.classList.remove("holding"); shelf(); }, 1000); }
    function up() { clearTimeout(timer); node.classList.remove("holding"); }
    node.addEventListener(window.PointerEvent ? "pointerdown" : "touchstart", down);
    ["pointerup", "pointercancel", "pointerleave", "touchend", "touchcancel"].forEach(function (t) { node.addEventListener(t, up); });
    node.addEventListener("click", function (e) { if (e.detail === 0) shelf(); });
  })();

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
    if (!book || document.body.classList.contains("shelf") || (target.closest && target.closest(".animal, .key, .turn, #books"))) return;
    var hit = null;
    if ($("stage").contains(target)) hit = nearest(pageEls[page].querySelectorAll(".animal, [data-far]"), x, y, $("stage").clientHeight * .14);
    else if ($("module").contains(target)) { hit = nearest($("keys").children, x, y, 60); if (hit) { playKey(hit.getAttribute("data-id")); return; } }
    if (hit) speak(hit.classList.contains("animal") ? voice(hit.getAttribute("data-id")) : hit.getAttribute("data-id") || hit.getAttribute("data-far"));
  }
  if (window.PointerEvent) document.addEventListener("pointerdown", function (e) { touched(e.target, e.clientX, e.clientY); });
  else document.addEventListener("touchstart", function (e) { for (var i = 0; i < e.changedTouches.length; i++) touched(e.target, e.changedTouches[i].clientX, e.changedTouches[i].clientY); });
  window.addEventListener("keydown", function (e) {
    if (document.body.classList.contains("shelf")) return;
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
  // Opens on the book that was open last time, or on the shelf.
  var last = null;
  try { last = localStorage.getItem("soundbook"); } catch (e) {}
  var start0 = BOOKS.filter(function (b) { return b.id === last; })[0];
  if (start0) open(start0); else { open(BOOKS[0]); shelf(); }
  initAudio();

  // The worker (sw.js) keeps a copy of the whole book on the iPad, so it opens with no internet.
  // Each time the page is opened or brought back to the front, and there is internet, it asks for a
  // newer version; when one has been fetched whole, the page reloads into it. Needs https, so a
  // plain file or http page just skips all this.
  if ("serviceWorker" in navigator && /^https:|^http:\/\/localhost/.test(location.href) && !inline) {
    var hadWorker = !!navigator.serviceWorker.controller, reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadWorker || reloading) return;                 // the very first install is not an update
      reloading = true; location.reload();
    });
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      function check() { if (reg && navigator.onLine !== false) reg.update().catch(function () {}); }
      document.addEventListener("visibilitychange", function () { if (!document.hidden) check(); });
      window.addEventListener("online", check);
      check();
    }).catch(function () {});
  }
})();
