# Animal sound book

A page for the kids' iPad that works like a board book with a sound module on its side: pages of
animals, and a grid of buttons that play each animal's sound. Tapping an animal on the page plays
it too. Static files only, no server code; once opened it works with no internet.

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
- Mashing: pressing the animal that is already speaking lets it finish; several touches landing
  together (a palm, both hands) play one sound.
- Swipes and drags do nothing. Pages turn only with the arrows in the top corners, away from where
  hands hold the iPad, and only when a short press is let go on one. One turn at a time.
- Nothing scrolls, zooms, selects text or opens a menu. There is nothing to break and no way out
  of the page from inside it.

## Change the book

`book.js` starts with two lists: `ANIMALS` (picture, name, what it says, button colour) and `PAGES`
(the words, the scenery, where each animal stands). A new animal needs an entry in `ANIMALS`, a
place on a page, `sounds/<id>.mp3` (mono, a few seconds), and its name in the list in `sw.js`.
After changing any file, bump `V` in `sw.js` so iPads that hold a copy fetch the new one.

## Recordings

From Wikimedia Commons, BigSoundBank and SoundBible, trimmed and levelled. Those marked CC BY or
CC BY-SA must keep this credit; the CC BY-SA ones are shared under that same licence.

| Animal | File on Commons | Author | Licence |
|---|---|---|---|
| Cow | Mudchute cow 1.ogg | Secretlondon | CC BY-SA 3.0 / GFDL |
| Pig | Mudchute pig 1.ogg, 2, 3 | Secretlondon | CC BY-SA 3.0 / GFDL |
| Sheep | Mudchute sheep 1.ogg | Secretlondon | CC BY-SA 3.0 / GFDL |
| Horse | Wiehern.ogg | Hü | Public domain |
| Rooster | Rooster crowing.ogg | Filo gèn' | CC BY-SA 4.0 / GFDL |
| Duck | Pekin duck & mallard.ogg | WaderClub | CC BY-SA 4.0 |
| Frog | Single Frog Croak.oga | MichaeltheFox8621 | CC BY-SA 4.0 |
| Dog | Barking of a dog.ogg | Amada44 | CC BY-SA 3.0 |
| Cat | Meow of a pleading cat.oga | Heismark | Public domain |
| Elephant | Elephant voice - trumpeting.ogg | தகவலுழவன் | CC0 |
| Owl | Strix aluco male.oga | Vianney Bajart (Vnyyy) | CC BY-SA 4.0 |
| Goat | BigSoundBank 0279, Bleating Goat | Joseph Sardin | CC0 |
| Bird | BigSoundBank 1670, Robin | Joseph Sardin | CC0 |
| Bee | BigSoundBank 1000, Bumblebee | Joseph Sardin | CC0 |
| Lion | Wikimedia Commons, Lion raring-sound1TamilNadu178.ogg | தகவலுழவன் | Public domain |
| Monkey | SoundBible, Chimpanzee | Mike Koenig | CC BY 3.0 |
| Wolf | Wolf howls.ogg | U.S. Fish and Wildlife Service | Public domain |

Wikimedia's file server often refuses cloud addresses outright (HTTP 429 with a ten-minute
`Retry-After`); retrying does not help. BigSoundBank (`https://bigsoundbank.com/UPLOAD/mp3/<number>.mp3`)
answers at once.
