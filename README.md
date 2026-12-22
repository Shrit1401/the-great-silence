# The Great Silence

A first-person murder mystery in your browser.

February 1958. An old friend calls you to a monastery in the mountains. Then the snow closes the road, and the bell rings at the wrong hour.

### [▶ Play it here](https://shrit1401.github.io/the-great-silence/)

![The Great Silence](media/title.jpg)

## What you do

You are the detective. You never speak. You look, you ask, you show what you found, and you decide.

- Search eight rooms and one body for clues.
- Question the monks. Each man gives you three answers, no more.
- What you show to a man, he remembers.
- There is more than one ending, and you can lose.

One play takes about 45 to 60 minutes. The game saves as you go.

| | |
|---|---|
| ![Snow in the courtyard](media/courtyard.jpg) | ![The men at supper](media/supper.jpg) |
| ![The Abbot's room](media/abbot.jpg) | ![The library](media/library.jpg) |

## Before you start

- You need a computer with a keyboard and a mouse. It does not work on a phone.
- It was made and tested in Chrome.
- Wear headphones and play in the dark.
- The first start can take a while, because the game loads its rooms and voices from the net.
- **For adults and older teens:** a murder, a hanged man, blood, the death of a child, and jump scares.

## Keys

| Key | |
|---|---|
| `W` `A` `S` `D` and the mouse | walk and look |
| `Shift` | walk faster |
| `E` | use, open, talk |
| `Q` | look closely: things that matter shine |
| `F` | lantern |
| `Tab` | notebook |
| `H` | what now? |
| `Esc` | pause and settings |

## Play it from your own computer

You need [Node.js](https://nodejs.org). Nothing else has to be installed.

```
git clone https://github.com/Shrit1401/the-great-silence.git
cd the-great-silence
node server.mjs
```

Then open http://localhost:4748. On a Mac you can also open `Play The Great Silence.command`, on Windows `Play The Great Silence.bat`.

## Change the game

**Spoilers:** `src/story/` and `src/script.json` hold the whole answer. Play first.

The page loads `game.js`, which is built from `src/`:

```
cd build
npm install
npm run build
```

It is made with [three.js](https://threejs.org), with rooms baked in Blender.

## Credits

All voices are computer voices. The rooms, people, sounds and fonts use free material from Poly Haven, MakeHuman, Kokoro, VSCO 2 Community Edition, Kenney, OpenGameArt, Gravity Sound and Google Fonts. The full list with links and licences is in [CREDITS.txt](CREDITS.txt), and the licence texts are in [licenses](licenses).
