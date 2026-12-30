const title = document.querySelector("h1");
function jiggleTitle() {
  title.classList.add("jiggling");
  const jiggle = title.getAnimations().find(animation => animation.animationName === "jiggle");
  if (jiggle) jiggle.currentTime = 0;
}
title.addEventListener("animationend", () => title.classList.remove("jiggling"));
title.addEventListener("pointerenter", event => {
  if (event.pointerType !== "touch") jiggleTitle();
});
history.scrollRestoration = "manual";
window.scrollTo(0, 0);
const startup = document.querySelector("#startup");
const music = document.querySelector("#music");
const snap = document.querySelector("#snap");
const paperFlip = document.querySelector("#paper-flip");
function playPaperFlip() {
  if (music.paused || !music.volume || music.muted) return;
  paperFlip.volume = music.volume;
  paperFlip.currentTime = 0;
  paperFlip.play().catch(() => {});
}
const musicToggle = document.querySelector("#music-toggle");
const musicVolume = document.querySelector("#music-volume");
music.volume = snap.volume = 0.5;
musicVolume.value = music.volume * 100;
musicVolume.addEventListener("input", () => {
  music.volume = musicVolume.valueAsNumber / 100;
});
function syncMusicButton() {
  musicToggle.setAttribute("aria-pressed", String(!music.paused));
  musicToggle.title = music.paused ? "Play music" : "Pause music";
}
function playMusic() {
  music.play().catch(() => {
    syncMusicButton();
    document.querySelector("#status").textContent = "Music could not play. Try the music button again.";
  });
}
music.addEventListener("play", syncMusicButton);
music.addEventListener("pause", syncMusicButton);
musicToggle.addEventListener("click", () => {
  if (music.paused) playMusic();
  else music.pause();
});
const printPhoto = startup.querySelector(".print");
const portrait = document.querySelector(".portrait");
function showBoard() {
  portrait.append(printPhoto);
  window.scrollTo(0, 0);
  jiggleTitle();
}
if (startup.showModal) {
  startup.showModal();
  let timeout;
  let flight;
  function revealBoard() {
    if (!startup.open) return;
    const from = printPhoto.getBoundingClientRect();
    const to = portrait.getBoundingClientRect();
    const x = to.left + to.width / 2 - from.left - from.width / 2;
    const y = to.top + to.height / 2 - from.top - from.height / 2;
    const scale = to.width / printPhoto.offsetWidth;
    startup.classList.add("revealing");
    flight = printPhoto.animate([
      { transform: "translateY(2%) rotate(-3deg)" },
      { transform: `translate(${x}px, calc(${y}px + 2%)) rotate(6deg) scale(${scale})` }
    ], { duration: 1600, easing: "ease-in-out", fill: "forwards" });
    flight.onfinish = () => startup.close();
  }
  const capture = document.querySelector("#capture");
  const introSound = document.querySelector("#intro-sound");
  let soundOn = true;
  introSound.addEventListener("click", () => {
    soundOn = !soundOn;
    introSound.setAttribute("aria-pressed", String(soundOn));
    introSound.textContent = soundOn ? "♫ Sound on" : "♫ Sound off";
    snap.muted = !soundOn;
    if (!soundOn) music.pause();
    else if (capture.disabled) playMusic();
  });
  startup.querySelector(".skip").addEventListener("click", () => {
    if (soundOn && !capture.disabled) playMusic();
    startup.close();
  });
  startup.addEventListener("close", () => {
    clearTimeout(timeout);
    snap.pause();
    flight?.cancel();
    showBoard();
  });
  function startIntro() {
    if (!startup.open || capture.disabled) return;
    capture.disabled = true;
    startup.querySelector(".skip").focus({ preventScroll: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function animateCamera() {
      if (!startup.open || startup.classList.contains("playing")) return;
      clearTimeout(timeout);
      startup.classList.add("playing");
      timeout = reduced ? setTimeout(() => startup.close(), 1500) : setTimeout(revealBoard, 3800);
    }
    if (soundOn) playMusic();
    if (!soundOn || reduced) return animateCamera();

    // Wait for the shutter's silent lead-in to start on cold audio devices.
    timeout = setTimeout(() => {
      snap.pause();
      animateCamera();
    }, 1800);
    snap.play().then(function syncFlash() {
      if (!startup.open || snap.paused) return;
      if (snap.currentTime > 0) animateCamera();
      else requestAnimationFrame(syncFlash);
    }).catch(animateCamera);
  }
  capture.addEventListener("click", startIntro);
  printPhoto.querySelector("img").decode().catch(() => {
    portrait.hidden = true;
    startup.close();
  });
} else {
  showBoard();
}
