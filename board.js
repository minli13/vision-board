const board = document.querySelector("#board");
const status = document.querySelector("#status");
const fullscreen = document.querySelector("#fullscreen");
if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  document.addEventListener("fullscreenchange", () => {
    fullscreen.title = document.fullscreenElement ? "Exit full screen" : "Enter full screen";
    fullscreen.setAttribute("aria-label", fullscreen.title);
  });
  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      announce("Could not switch full screen mode.");
    }
  });
}
const narrow = window.matchMedia("(max-width: 700px)");
let frontLayer = 10;
const elements = [];
const layouts = [new Map(), new Map()];
let moved = layouts[Number(narrow.matches)];

// Card centers in board percentages, followed by tilt in degrees.
const desktopPositions = [
  [15, 11, -9], [38, 13, 6], [62, 16, -5], [87, 13, 9],
  [13, 34, 5], [39, 38, -7], [61, 36, 8], [86, 34, -6],
  [15, 59, -6], [37, 63, 4], [59, 58, -9], [86, 59, 7],
  [12, 86, 8], [39, 86, -5], [62, 84, 6], [87, 87, -6]
];
const mobilePositions = [
  [26, 5, -7], [75, 7, 5], [25, 16, 4], [71, 20, -7],
  [26, 29, -5], [76, 33, 6], [25, 41, 7], [75, 45, -4],
  [26, 54, -6], [74, 57, 5], [25, 66, 4], [72, 70, -6],
  [23, 79, 6], [73, 82, 5], [28, 93, -4], [76, 94, -5]
];
function place(el, index) {
  const [x, y, angle] = (narrow.matches ? mobilePositions : desktopPositions)[index];
  el.style.left = x + "%";
  el.style.top = y + "%";
  el.style.setProperty("--angle", angle + "deg");
}
function raise(el) { el.style.zIndex = ++frontLayer; }
function announce(message) { status.textContent = message; }
function movementBounds(el) {
  const minX = el.offsetWidth / 2;
  const minY = el.offsetHeight / 2;
  return { minX, minY, maxX: board.clientWidth - minX, maxY: board.clientHeight - minY };
}
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function clampPosition(el, left, top) {
  const { minX, minY, maxX, maxY } = movementBounds(el);
  el.style.left = 100 * clamp(left, minX, maxX) / board.clientWidth + "%";
  el.style.top = 100 * clamp(top, minY, maxY) / board.clientHeight + "%";
  moved.set(el, { left: el.style.left, top: el.style.top });
}

function createCard(card, index) {
  const el = document.createElement("article");
  el.className = "polaroid " + card.shape;
  el.tabIndex = 0;
  el.setAttribute("aria-label", card.caption + " Polaroid. Use arrow keys to move.");
  el.innerHTML = `
    <span class="tape ${card.tape}" aria-hidden="true"></span>
    <div class="front">
      ${card.photos.map(photo => `<img class="photo" src="${photo.src}" alt="${photo.alt}" decoding="async" draggable="false">`).join("")}
      ${card.photos.length > 1 ? `<span class="dots" aria-hidden="true">${"<i></i>".repeat(card.photos.length)}</span>` : ""}
    </div>
    <div class="back" inert><div class="back-content"><strong></strong><p></p></div></div>
    ${card.photos.length > 1 ? '<button class="next-photo" type="button" aria-label="Next photo" title="Next photo">→</button>' : ''}
    <div class="caption"><span>${card.caption}</span><button class="flip" type="button" aria-label="Flip ${card.caption} for notes" aria-pressed="false" title="Flip Polaroid">↻</button></div>`;
  let photoIndex = 0;
  const front = el.querySelector(".front");
  const photos = front.querySelectorAll(".photo");
  const dots = front.querySelectorAll(".dots i");
  const back = el.querySelector(".back");
  function showPhoto(index) {
    photoIndex = index;
    const { goal, note } = card.photos[index];
    back.querySelector("strong").textContent = goal;
    back.querySelector("p").textContent = note;
    back.scrollTop = 0;
    photos.forEach((photo, i) => {
      photo.setAttribute("aria-hidden", String(i !== index));
      dots[i]?.classList.toggle("active", i === index);
    });
  }
  showPhoto(0);
  const next = el.querySelector(".next-photo");
  if (next) next.addEventListener("click", () => {
    showPhoto((photoIndex + 1) % photos.length);
    raise(el);
    announce(card.caption + " photo " + (photoIndex + 1) + " of " + card.photos.length);
  });
  const flip = el.querySelector(".flip");
  function showGoals(flipped) {
    el.classList.toggle("flipped", flipped);
    front.inert = flipped;
    back.inert = !flipped;
    flip.setAttribute("aria-pressed", String(flipped));
    flip.setAttribute("aria-label", flipped ? "Show " + card.caption + " photo" : "Flip " + card.caption + " for notes");
    flip.title = flip.getAttribute("aria-label");
  }
  el.resetCard = () => {
    showPhoto(0);
    showGoals(false);
  };
  flip.addEventListener("click", () => {
    const flipped = !front.inert;
    showGoals(flipped);
    playPaperFlip();
    raise(el);
    announce(flipped ? card.photos[photoIndex].goal + ". " + card.photos[photoIndex].note : card.caption + " photo shown.");
  });
  enableMovement(el);
  place(el, index);
  board.append(el);
  elements.push(el);
}
cards.forEach(createCard);

function enableMovement(el) {
  let drag = null;
  el.addEventListener("pointerdown", event => {
    if (drag || event.target.closest("button") || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: el.offsetLeft, top: el.offsetTop,
      ...movementBounds(el), dx: 0, dy: 0 };
    el.setPointerCapture(event.pointerId);
    el.classList.add("dragging");
    raise(el);
  });
  el.addEventListener("pointermove", event => {
    if (!drag || drag.id !== event.pointerId) return;
    drag.dx = clamp(drag.left + event.clientX - drag.x, drag.minX, drag.maxX) - drag.left;
    drag.dy = clamp(drag.top + event.clientY - drag.y, drag.minY, drag.maxY) - drag.top;
    el.style.translate = drag.dx + "px " + drag.dy + "px";
  });
  el.cancelDrag = () => {
    drag = null;
    el.style.translate = "";
    el.classList.remove("dragging");
  };
  function finish(event) {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.dx || drag.dy) clampPosition(el, drag.left + drag.dx, drag.top + drag.dy);
    el.cancelDrag();
  }
  el.addEventListener("pointerup", finish);
  el.addEventListener("pointercancel", finish);
  el.addEventListener("lostpointercapture", finish);
  el.addEventListener("keydown", event => {
    if (event.target !== el) return;
    const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    const step = event.shiftKey ? 20 : 5;
    clampPosition(el, el.offsetLeft + direction[0] * step, el.offsetTop + direction[1] * step);
    raise(el);
  });
}
const stickers = board.querySelectorAll(".sticker");
for (const sticker of stickers) enableMovement(sticker);
document.querySelector("#reset").addEventListener("click", () => {
  resetBoard();
  announce("Original board restored.");
});
function resetBoard() {
  const starts = new Map();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const el of moved.keys()) starts.set(el, el.getBoundingClientRect());
  }
  layouts.forEach(layout => layout.clear());
  frontLayer = 10;
  for (const sticker of stickers) {
    sticker.cancelDrag();
    sticker.style.left = sticker.style.top = sticker.style.zIndex = "";
  }
  elements.forEach((el, index) => {
    place(el, index);
    el.style.zIndex = "";
    el.resetCard();
    el.cancelDrag();
  });
  for (const [el, start] of starts) {
    const end = el.getBoundingClientRect();
    el.animate({ translate: [`${start.left - end.left}px ${start.top - end.top}px`, "0px 0px"] },
      { duration: 420, easing: "ease-out" });
  }
}

// Keep independent arrangements for the two- and four-column boards.
new ResizeObserver(() => {
  const layout = layouts[Number(narrow.matches)];
  if (layout !== moved) {
    moved = layout;
    for (const el of [...elements, ...stickers]) {
      el.cancelDrag();
      el.style.left = el.style.top = "";
      if (moved.has(el)) Object.assign(el.style, moved.get(el));
    }
  }
  elements.forEach((el, index) => {
    if (!moved.has(el)) place(el, index);
  });
  for (const el of moved.keys()) clampPosition(el, el.offsetLeft, el.offsetTop);
}).observe(board);
