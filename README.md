# Mandy’s 2027 Vision Board

An interactive digital scrapbook built for Handshake’s **2027 Vision Board Challenge** with OpenAI. Each photo represents one of my 21 goals for the year. Flip a Polaroid to read the handwritten note behind it.

[Live demo](https://mandys-2027.netlify.app/) · [Getting started](#getting-started) · [Customization](#customization)

<a href="https://mandys-2027.netlify.app/">
  <img src="docs/vision-board.jpg" width="640" alt="Mandy’s 2027 vision board with 16 Polaroids, handwritten captions, washi tape, and stickers on pink grid paper">
</a>

## Features

- **Camera intro** — Press the red shutter to watch a portrait develop, or skip straight to the board.
- **Interactive Polaroids** — Flip cards to read their goals. Dots mark stacks where you can cycle through multiple photos and notes.
- **Movable scrapbook pieces** — Rearrange 16 Polaroids and 10 stickers with a mouse, touch, or keyboard.
- **Responsive layouts** — Desktop and mobile arrangements are tracked separately until you reset or reload the page.
- **Audio and display controls** — Toggle the lo-fi soundtrack, adjust the volume, or enter full screen. The intro respects reduced-motion preferences.

<details>
<summary>View all 21 goals by category</summary>

| Area | What I’m working toward |
| --- | --- |
| Programming | Enter three hackathons, win at least one, finish four personal projects, and learn four new concepts or languages. |
| Fitness | Strength train three times a week, work up to a 25 lb biceps curl, cook three meals a week, eat on time, and exercise or stretch for 30 minutes three days a week. |
| Hobbies | Reach 1500+ Elo on Chess.com, crochet a bear and a flower bag, read a book in Japanese, read 12 books in 2027, and spend an hour reading each day. |
| Friendships | See four movies at the theatre, attend two concerts, plan a Disneyland trip with friends, and visit two museums or galleries. |
| Career | Land a software engineering internship and find a job as a software engineer. |
| Independence | Get my license before graduation, drive solo for boba, build a skincare routine, and share at least one photo a month. |

</details>

## Getting started

Download or clone the repository and open [index.html](index.html) in a modern browser. The project uses HTML, CSS, and vanilla JavaScript. All assets are bundled locally, so no installation or build step is required.

### Controls

| Action | Control |
| --- | --- |
| Move a card or sticker | Drag it, or focus it with Tab and use the arrow keys. Hold Shift for larger steps. |
| Flip a card | Select the circular arrow next to its caption. |
| Cycle photos | Hover over a stack or use Tab to reveal the next arrow. On touchscreens, the arrow stays visible. |
| Adjust sound | Use the intro sound toggle or the music button in the header. Hover over or focus the music button to reveal the volume slider. |
| Skip the intro or exit full screen | Press Escape. |
| Restore the initial layout and photos | Select **Reset board**. |

## Project structure

```text
vision-board/
├── assets/       Photos, audio, fonts, and illustrations
├── docs/         README screenshot
├── index.html    Page structure and camera illustration
├── styles.css    Layout, typography, and animations
├── goals.js      Photo collections and personal goals
├── startup.js    Camera intro, audio, and title animation
└── board.js      Card rendering, movement, and controls
```

## Customization

To add a photo to an existing Polaroid, save a WebP copy in `assets/web/` and add an entry to the frame’s `photos` array in [goals.js](goals.js). The first photo is the cover. Match the frame’s orientation (`tall`, `wide`, or `square`) and remove location metadata before publishing.

```js
{
  src: "assets/web/hackathon.webp",
  alt: "Team working together on laptops",
  goal: "3 hackathons",
  note: "Compete in all 3 and win at least 1."
}
```

## Deployment

Netlify publishes the repository root when changes are pushed to `main`. The [live site](https://mandys-2027.netlify.app/) is the version linked in the Handshake submission.

## Credits

- **Design and development** — Mandy, with OpenAI Codex
- **Photography** — Personal portrait provided by Mandy and goal photos from [Pexels](https://www.pexels.com/license/)
- **Audio** — Original music and sound effects generated with OpenAI Sound
- **Typography** — Gaegu, Patrick Hand, and Caprasimo, distributed under the [SIL Open Font License](assets/fonts/)
