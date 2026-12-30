# Mandy’s 2027 Vision Board

An interactive scrapbook with six goals, 16 movable Polaroids, 21 goal photos and 10 stickers. Built with HTML, CSS and vanilla JavaScript.

## Run locally

Open `index.html` in a modern browser. All assets are local. No installation or build step is needed.

## Explore the board

- Press the red shutter to start. Sound defaults to 50%. Use **Sound on** to mute the intro and board. The music note in the header pauses and resumes playback, with a volume slider on hover or focus.
- **Skip intro** or Escape opens the board immediately. Music continues if you already started it. Reduced motion skips the flash and shutter sound.
- Drag photos and stickers, or focus one with Tab and use the arrow keys. Hold Shift for larger steps.
- Use the circular arrow to read the goals. Scroll inside longer notes.
- Dots mark photos with more images. Hover or focus the next arrow to cycle through them. The arrow stays visible on touch screens.
- Use the full-screen button where supported. Escape exits full screen.
- Wide and narrow layouts remember their own positions during the visit. **Reset board** clears both arrangements and restores the first photo on each card. Reloading starts fresh.

## Goals

- Programming — learn and build, win a hackathon
- Exercise — body recomposition, build strength, eat healthier
- Hobbies — crocheting, reading, chess, drawing
- Time with friends — concerts, museums, hangouts
- Career — find internships, apply for jobs
- Independence — get a driver’s license, build confidence, care for mental health

## Add your own photos

Edit the `goals` list in `goals.js`. Each frame has a shape (`tall`, `wide` or `square`) and a list of photos with descriptive alt text. Keep similar orientations in each frame and put the cover first.

For example, a programming card can contain two photos:

```js
photos: [
  { src: "assets/web/hackathon.webp", alt: "A team working on laptops" },
  { src: "assets/web/code-desk.webp", alt: "A desk with a coding project" }
]
```

## Publishing and credits

Publish the contents of this folder with `index.html` at the site root. Keep original JPEGs private. The public files use resized WebP copies with orientation applied and metadata removed. Check replacement images for location data before publishing.

Personal portrait provided by Mandy. Goal photography from [Pexels](https://www.pexels.com/license/). Gaegu is the handwritten font. Patrick Hand and Caprasimo are fallback fonts. All three are bundled under the SIL Open Font License with licenses in `assets/fonts/`.

## Files

- `index.html` — page structure
- `styles.css` — wall, frames and responsive styling
- `goals.js` — goals, photos and frame shapes
- `startup.js` — camera intro, portrait transition and title animation
- `board.js` — layout, movement, controls and reset
- `assets/` — web photos, font files, camera icon and wall texture
