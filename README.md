# Animal sound book

Sound books for the kids' iPad. Each works like a board book with a sound module on its side: pages
of pictures, and a grid of buttons that play each one's sound. Tapping a picture on the page plays
it too. Static files only, no server code; once opened it works with no internet.

Four books sit on a shelf:

- **Animal sounds**: farm, pond, garden, savanna and night, 17 animals.
- **Winter holiday**: a short story in five pages. Snow at the playground with a snowman, the icy
  pond with a penguin and a seal, a polar bear at dusk, Santa and a reindeer flying by, then home
  by the tree and the fire. 12 sounds.
- **Bird sounds**: seven pages and fifteen birds: robin, dove and woodpecker in the garden; hen,
  chick, rooster and turkey on the farm; duck and goose at the pond; cuckoo and crow in the woods; a
  seagull by the sea; parrot and peacock in the jungle; the owl at night.
- **Little Penguin and the Jingle** (a story, 10 pages): Little Penguin hears bells far away and
  waddles off to find them, meeting the wind, Seal, Snowman and Polar Bear before Santa's reindeer.

In the storybook a grown-up reads the words and the child supplies the sounds. Each sound sits in
the sentence as a small picture; the button whose turn it is pulses, and when the page's sounds
are done the arrow to the next page pulses. Nothing is ever locked: every button works at any time.
A story page is a `text` with cues like `[cow]` in `book.js`; `as` lets a sound come out of another
character (Rooster mooing) and `far` plays one from a far-off spot on the page.

The page opens on the book that was open last. To get back to the shelf, hold the small books
button in the corner of the sound module for one second; a tap on it does nothing.

## Try it on this machine

```sh
python3 -m http.server 8123    # http://localhost:8123
```

## Put it on the iPad

GitHub Pages serves the `gh-pages` branch, and `.github/workflows/pages.yml` keeps that branch equal
to `main`, so a push to `main` is all it takes. The address is
`https://jklewa.github.io/animal-sound-book/`, open to anyone who has it. Open it in Safari on the
iPad, then Share → Add to Home Screen.

A web page cannot stop the iPad's own gestures (swipe up to go home, the dock, Control Center).
For toddlers, lock the iPad to the book with **Guided Access**: Settings → Accessibility → Guided
Access, turn it on and set a passcode; open the book and triple-click the top (or Home) button.
Triple-click again to leave.

## Made for 2 and 3 year olds

- A sound starts the moment a finger lands, however long or sloppy the press.
- A touch that lands beside an animal, or between two buttons, counts for the nearest one.
- The grid of buttons drives the book: a button turns to the page where its animal is (in a story, the
  next page that has it) and plays it there, so a child never needs the arrows. A page turn waits a
  second after the last sound started, so mashing the grid can't flick through the book.
- Mashing: pressing the animal that is already speaking lets it finish; several touches landing
  together (a palm, both hands) play one sound.
- Swipes and drags do nothing. Pages turn only with the arrows in the top corners, away from where
  hands hold the iPad, and only when a short press is let go on one. One turn at a time.
- Nothing scrolls, zooms, selects text or opens a menu. There is nothing to break and no way out
  of the page from inside it.

## Change the book

The pictures are drawn in `art.js`, one SVG per character and prop, all in the same flat style.
Each character is a small skeleton of nested joints (body, neck, head, jaw, ears, tail, legs, wings,
trunk). While idle the joints blink, breathe and wag from CSS in `index.html`. While a sound plays,
`book.js` poses them from the recording itself: one number eases in while the animal is sounding
(the wolf lifts its head to the sky, the elephant raises its trunk) and another follows the
loudness moment by moment (a jaw opens on each bark or quack). Each joint's `data-m` says how far
it turns, shifts or grows with those two numbers; the format is at the top of `art.js`. A new
character needs a drawing in `art.js` under the same id as its sound, and a replaced sound is
acted out with no further work.

`book.js` starts with the data: `ALL` (everything that makes a sound: name, what it says, button colour), one list of pages per book (the words, the scenery, where each picture stands), and
`BOOKS` (title, cover, which buttons its module has). A new sound needs an entry in `ALL`, its id
in a book's `keys`, a place on a page, `sounds/<id>.mp3` (mono, a few seconds), and its name in the
list in `sw.js`.
Nothing else is needed to ship a change: every push to `main` is published as a new version, and
an iPad that holds a copy fetches it the next time the book is opened with internet, then reloads
into it. With no internet it keeps using the copy it has.

## Recordings

From Wikimedia Commons, BigSoundBank and SoundBible, trimmed and levelled. Those marked CC BY or
CC BY-SA must keep this credit; the CC BY-SA ones are shared under that same licence.

| Animal | File on Commons | Author | Licence |
|---|---|---|---|
| Cow | Mudchute cow 1.ogg | Secretlondon | CC BY-SA 3.0 / GFDL |
| Pig | Mudchute pig 1.ogg, 2, 3 | Secretlondon | CC BY-SA 3.0 / GFDL |
| Sheep | Mudchute sheep 1.ogg | Secretlondon | CC BY-SA 3.0 / GFDL |
| Horse | BigSoundBank 0284, Neighing of a Horse | Joseph Sardin | CC0 |
| Rooster | Rooster crowing.ogg | Filo gèn' | CC BY-SA 4.0 / GFDL |
| Duck | BigSoundBank 0276, Ducks | Joseph Sardin | CC0 |
| Frog | Single Frog Croak.oga | MichaeltheFox8621 | CC BY-SA 4.0 |
| Dog | Barking of a dog 2.ogg | Amada44 | CC BY-SA 3.0 |
| Cat | Felis silvestris catus meows.ogg | Tobias Puderer | CC BY-SA 3.0 / GFDL |
| Elephant | SoundBible, Elephant Trumpeting | SoundBible | CC BY 3.0 |
| Owl | Strix aluco male.oga | Vianney Bajart (Vnyyy) | CC BY-SA 4.0 |
| Goat | BigSoundBank 0279, Bleating Goat | Joseph Sardin | CC0 |
| Bird | BigSoundBank 1670, Robin | Joseph Sardin | CC0 |
| Bee | BigSoundBank 1000, Bumblebee | Joseph Sardin | CC0 |
| Lion | Wikimedia Commons, Lion raring-sound1TamilNadu178.ogg | தகவலுழவன் | Public domain |
| Monkey | SoundBible, Ape (hoots) then Chimpanzee (calls) | SoundBible (public domain); Mike Koenig | Public domain; CC BY 3.0 |
| Wolf | Wolf howls.ogg | U.S. Fish and Wildlife Service | Public domain |

Winter holiday (owl and wolf are shared with the animal book):

| Sound | Source | Author | Licence |
|---|---|---|---|
| Snowman's giggle | BigSoundBank 1420, Boy 2-3 years old, tickling | Joseph Sardin | CC0 |
| Boots | BigSoundBank 0208, Footstep in the Snow | Joseph Sardin | CC0 |
| Wind | BigSoundBank 0155, Whistling of the Wind | Joseph Sardin | CC0 |
| Penguin | Wikimedia Commons, 20091121 Little Penguin calls at St Kilda Breakwater.ogg | Mikeybear | CC BY 3.0 |
| Seal | SoundBible, Seal Call Zoo | Mike Koenig | CC BY 3.0 |
| Polar bear | SoundBible, Bear (a grizzly, not a polar bear) | SoundBible | CC BY 3.0 |
| Reindeer's bells | SoundBible, Sleigh Bells Ringing | Mike Koenig | CC BY 3.0 |
| Santa | BigSoundBank 2074, Santa Claus, Oh Oh Oh | Joseph Sardin | CC0 |
| Tree lights | Made for this book (a synthesised chime) | | CC0 |
| Fire | BigSoundBank 0030, Fireplace | Joseph Sardin | CC0 |

The bird book (the duck, rooster and owl are the ones above). xeno-canto numbers are recordings at
`https://xeno-canto.org/<number>`.

| Bird | Source | Recordist | Licence |
|---|---|---|---|
| Robin | BigSoundBank 1670, Robin | Joseph Sardin | CC0 |
| Dove | xeno-canto 890276, Eurasian Collared Dove | Geoff Carey | CC BY-NC-SA 4.0 |
| Woodpecker | xeno-canto 1098819, Great Spotted Woodpecker (drumming) | Christian Bøggild | CC BY-NC-SA 4.0 |
| Hen | BigSoundBank 0282, Henhouse | Joseph Sardin | CC0 |
| Chick | BigSoundBank 0431, Chick 2 | Joseph Sardin | CC0 |
| Turkey | xeno-canto 991221, Wild Turkey | Olivier Swift, Hélène Cartaud | CC BY-NC-SA 4.0 |
| Goose | xeno-canto 1174837, Greylag Goose | Petr Holecek | CC0 |
| Cuckoo | xeno-canto 1107363, Common Cuckoo | Christian Bøggild | CC BY-NC-SA 4.0 |
| Crow | BigSoundBank 0956, Crows | Joseph Sardin | CC0 |
| Seagull | xeno-canto 1151377, European Herring Gull | Olivier Swift | CC BY-NC-SA 4.0 |
| Parrot | xeno-canto 830833, Red-and-green Macaw | Jayrson Araujo de Oliveira | CC BY-NC-SA 4.0 |
| Peacock | xeno-canto 1004128, Indian Peafowl | Radek Grochowski | CC BY-NC-SA 4.0 |

The CC BY-NC-SA clips may be shared only with credit, not for money, and under the same licence.

Wikimedia's file server often refuses cloud addresses outright (HTTP 429 with a ten-minute
`Retry-After`); retrying does not help. BigSoundBank (`https://bigsoundbank.com/UPLOAD/mp3/<number>.mp3`)
answers at once.

## Checking the sounds

`tools/soundcheck` listens to every clip in this app and in the music app with two models and says
whether each sounds like what the child is meant to hear:

- **AST** (trained on Google's AudioSet) names what it hears with 527 labels, such as *Moo*, *Neigh*,
  *Harp*, *Brass instrument* or *Jingle bell*. It is used wherever such a label exists.
- **CLAP** compares the sound with a written description, such as "a seal barking" or "a solo flute
  playing with an orchestra", and ranks it against every other sound in the app. It judges the sounds
  AudioSet has no label for (elephant, monkey, seal, penguin, gull, woodpecker, parrot, peacock,
  Santa's "ho ho ho", the English horn, the celesta).

The descriptions are in `intents.py`: change one there when a sound's job changes.

```sh
tools/soundcheck/setup.sh            # once: installs onnxruntime and downloads the models (~1.1 GB)
python3 tools/soundcheck/check.py    # every clip: ok / weak / WRONG, with what the models hear
python3 tools/soundcheck/pick.py fire 4 candidates/*.mp3   # the best 4-second windows of new recordings
```

It expects the music app checked out next to this one (or set `MUSIC_DIR`). Its verdicts are a
strong hint, not the last word: still listen to anything it calls weak.

What it found and what changed (December 2026): it flagged the bee, fire, wind, penguin, seal, monkey,
woodpecker, peacock and pig, but a grown-up listening preferred the original bee, fire, wind and
penguin and judged the seal, woodpecker, peacock and pig right as they are. Those are listed in
`EAR_OK` in `intents.py`, and the check now reports them as "ok (by ear)". Only the snowman's giggle
was replaced. The models are a strong hint, and an ear has the last word.