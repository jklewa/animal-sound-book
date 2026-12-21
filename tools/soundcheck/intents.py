# What each clip is meant to be: what a child should hear when they press it.
ANIMAL = {
 "cow": "a cow mooing", "pig": "a pig oinking and grunting", "sheep": "a sheep bleating baa", "horse": "a horse neighing",
 "rooster": "a rooster crowing cock-a-doodle-doo", "duck": "a duck quacking", "goat": "a goat bleating", "frog": "a frog croaking ribbit",
 "dog": "a dog barking", "cat": "a cat meowing", "bird": "a small songbird singing", "bee": "a bee buzzing", "lion": "a lion roaring",
 "elephant": "an elephant trumpeting", "monkey": "a monkey hooting and screeching", "owl": "an owl hooting", "wolf": "a wolf howling",
 "snowman": "a small child giggling", "boots": "footsteps crunching in snow", "wind": "wind blowing and whistling", "penguin": "penguins calling",
 "seal": "a seal barking", "polarbear": "a bear growling", "reindeer": "sleigh bells jingling", "santa": "a man laughing ho ho ho",
 "tree": "a twinkling magical chime", "fire": "a fire crackling", "robin": "a robin singing", "dove": "a dove cooing",
 "woodpecker": "a woodpecker drumming on a tree", "hen": "a hen clucking", "chick": "a baby chick peeping", "turkey": "a turkey gobbling",
 "goose": "a goose honking", "cuckoo": "a cuckoo bird calling cuckoo", "crow": "a crow cawing", "gull": "a seagull crying",
 "parrot": "a parrot squawking", "peacock": "a peacock calling loudly"}
ANIMAL_EXTRA = ["silence", "crickets and insects chirping", "people talking", "traffic and cars", "rain falling", "music playing", "a baby crying", "water splashing"]
MUSIC = {
 "waltz": ("a solo piano playing a fast waltz", ["piano"]),
 "spring": ("a violin with a string orchestra playing a bright cheerful baroque piece", ["violin"]),
 "celloprelude": ("a solo cello playing", ["cello"]),
 "morning": ("a flute playing a gentle melody with an orchestra", ["flute"]),
 "festival": ("a brass fanfare with trumpets and trombones and an orchestra", ["trumpet"]),
 "harp": ("a solo harp playing", ["harp"]),
 "mountainking": ("an orchestra playing loudly with crashing drums and cymbals", ["drums"]),
 "italian": ("a full orchestra playing a joyful fast symphony", ["orchestra"]),
 "fifth": ("an orchestra playing a dramatic symphony, strings in unison", ["violin", "cello"]),
 "menuetto": ("a solo piano playing a gentle minuet", ["piano"]),
 "moonlight": ("a solo piano playing fast and stormy", ["piano"]),
 "egmont": ("a full orchestra playing a triumphant ending with brass", ["trumpet"]),
 "eroica3": ("an orchestra playing a fast lively scherzo", ["violin", "cello"]),
 "eroica": ("a full orchestra playing a triumphant finale", ["orchestra"]),
 "figaro": ("a fast bustling orchestral overture with strings and woodwinds", ["violin", "flute"]),
 "sonata": ("a solo piano playing a simple classical sonata", ["piano"]),
 "fluteconcerto": ("a solo flute playing with an orchestra", ["flute"]),
 "symphony40": ("strings playing an urgent fast melody", ["violin", "cello"]),
 "nachtmusik": ("a string orchestra playing a bright serenade", ["violin", "cello"]),
 "goodnight": ("a string quartet playing a slow gentle piece", ["violin", "cello"]),
 "summer": ("a slow languid violin and strings piece", ["violin"]),
 "storm": ("a fast furious violin and strings storm", ["violin"]),
 "autumn": ("a cheerful dancing violin and strings piece", ["violin"]),
 "winter": ("shivering fast violins and strings", ["violin"]),
 "fireside": ("a slow violin melody over plucked strings", ["violin"]),
 "ncmarch": ("an orchestra playing a march with trumpets", ["trumpet", "drums"]),
 "sugarplum": ("a celesta playing a delicate tinkling melody", ["celesta"]),
 "trepak": ("an orchestra playing a fast Russian dance with tambourine", ["violin", "drums"]),
 "reedflutes": ("flutes playing a light dance", ["flute"]),
 "flowers": ("a harp playing flowing arpeggios", ["harp"]),
 "newworld": ("brass and horns playing a mighty theme with an orchestra", ["trumpet"]),
 "largo": ("an english horn playing a slow sad melody over soft strings", ["english horn"]),
 "polonaise": ("a solo piano playing a proud heroic polonaise", ["piano"]),
 "raindrop": ("a solo piano playing a calm gentle prelude", ["piano"]),
 "nocturne": ("a solo piano playing a dreamy nocturne", ["piano"])}
# what each character on the page looks like, as a sound
INSTRUMENT = {"piano": "a solo piano", "violin": "a violin", "cello": "a cello", "flute": "a flute", "harp": "a harp", "trumpet": "a trumpet",
 "drums": "drums and timpani", "celesta": "a celesta, like tinkling bells", "english horn": "an english horn or oboe", "orchestra": "a full symphony orchestra",
 "harpsichord": "a harpsichord", "marimba": "a marimba", "guitar": "a guitar", "organ": "an organ", "choir": "a choir singing", "clarinet": "a clarinet", "french horn": "a french horn"}

# AudioSet labels to expect. Santa's "ho ho ho" has none (AST calls it speech), so CLAP judges it, as it does
# the elephant, monkey, seal, penguin, gull, woodpecker, parrot and peacock.
AST_ANIMAL = {"cow": ["Cattle, bovinae", "Moo"], "pig": ["Pig", "Oink"], "sheep": ["Sheep", "Bleat"], "horse": ["Horse", "Neigh, whinny"],
 "rooster": ["Chicken, rooster", "Crowing, cock-a-doodle-doo"], "duck": ["Duck", "Quack"], "goat": ["Goat", "Bleat"], "frog": ["Frog", "Croak"],
 "dog": ["Dog", "Bark"], "cat": ["Cat", "Meow"], "bird": ["Bird vocalization, bird call, bird song", "Chirp, tweet"], "bee": ["Bee, wasp, etc.", "Buzz"],
 "lion": ["Roaring cats (lions, tigers)", "Roar"], "owl": ["Owl", "Hoot"], "wolf": ["Howl"], "snowman": ["Giggle", "Baby laughter", "Laughter"],
 "boots": ["Walk, footsteps", "Crunch"], "wind": ["Wind"], "polarbear": ["Growling", "Roar"], "reindeer": ["Jingle bell"],
 "tree": ["Chime", "Wind chime", "Tubular bells", "Bell", "Glockenspiel", "Ding", "Jingle, tinkle"], "fire": ["Fire", "Crackle"], "robin": ["Bird vocalization, bird call, bird song", "Chirp, tweet"],
 "dove": ["Pigeon, dove", "Coo"], "hen": ["Chicken, rooster", "Cluck"], "chick": ["Chirp, tweet", "Chicken, rooster"], "turkey": ["Turkey", "Gobble"],
 "goose": ["Goose", "Honk"], "cuckoo": ["Bird vocalization, bird call, bird song"], "crow": ["Crow", "Caw"]}

# Judged right by a grown-up listening, whatever the models say (December 2026). The check reports these as "ok (by ear)".
EAR_OK = {"animal": {"bee", "fire", "wind", "penguin", "seal", "woodpecker", "peacock", "pig"}, "music": {"egmont"}}
