const introOverlay = document.getElementById("intro-overlay");
const startBtn = document.getElementById("start-btn");
const audioHud = document.getElementById("audio-hud");
const volumeBar = document.getElementById("volume-bar");
const volumeFill = document.getElementById("volume-fill");
const volumeText = document.getElementById("volume-text");
const switchTrackBtn = document.getElementById("switch-track-btn");
const togglePlayBtn = document.getElementById("toggle-play-btn");
const trackLabel = document.getElementById("track-label");

const matrixCanvas = document.getElementById("matrix-canvas");
const mCtx = matrixCanvas.getContext("2d");
const particleCanvas = document.getElementById("particle-canvas");
const pCtx = particleCanvas.getContext("2d");

const envelopeStage = document.getElementById("envelope-stage");
const envelopeBtn = document.getElementById("envelope-btn");
const letterModal = document.getElementById("letter-modal");
const closeLetterBtn = document.getElementById("close-letter-btn");
const letterScroll = document.getElementById("letter-scroll");
const letterTextEl = document.getElementById("letter-text");
const replayBtn = document.getElementById("replay-btn");
const recapBtn = document.getElementById("recap-btn");

const bookModal = document.getElementById("book-modal");
const bookViewport = document.getElementById("book-viewport");
const bookPage = document.getElementById("book-page");
const bookImg = document.getElementById("book-img");
const bookVideo = document.getElementById("book-video");
const bookPlaceholder = document.getElementById("book-placeholder");
const bookCaption = document.getElementById("book-caption");
const bookCounter = document.getElementById("book-counter");
const prevPageBtn = document.getElementById("prev-page-btn");
const nextPageBtn = document.getElementById("next-page-btn");
const toGoodbyeBtn = document.getElementById("to-goodbye-btn");

const goodbyeModal = document.getElementById("goodbye-modal");
const gbActions = document.getElementById("gb-actions");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const giftReveal = document.getElementById("gift-reveal");
const gbReplayBtn = document.getElementById("gb-replay-btn");

const LETTER_MESSAGE = `Happy New Year 2027, chị iuu! 🎆

Gặp chị là điều may mắn nhất của em trong năm 2026. Sang năm mới, chúc chị lúc nào cũng rạng rỡ, hạnh phúc và gặp toàn điều tốt đẹp. Mong rằng trên chặng đường sắp tới, chị vẫn cho phép em được đi cùng, quan tâm và làm chị cười mỗi ngày nha! ❤️`;

const SEQUENCE = [
  { text: "3", duration: 1300 },
  { text: "2", duration: 1300 },
  { text: "1", duration: 1300 },
  { text: "HAPPY", duration: 1650 },
  { text: "NEW YEAR", duration: 1850 },
  { text: "2027", duration: 1600 },
  { text: "CHỊ IUU", duration: 1900 },
  { text: "❤️❤️", duration: 2400 }
];

const RECAP_PHOTOS = [
  { type: "image", src: "assets/photos/01.jpg", caption: "Úi, cuối cùng chị cũng đồng ý kb rồi yehhh 😍" },
  { type: "image", src: "assets/photos/02.jpg", caption: "Biết là che rồi mà vẫn thấy xinh =))" },
  { type: "image", src: "assets/photos/03.jpg", caption: "Ui trời tối hôm đó ngủ ngon thiệc ạa💕" },
  { type: "image", src: "assets/photos/04.jpg", caption: "Công túa dới hoàng tử này báa!" },
  { type: "image", src: "assets/photos/05.jpg", caption: "Đợi em làm tấm ảnh bá bá tí nheng 📸" },
  { type: "image", src: "assets/photos/06.jpg", caption: "Chơi gem chung nè 👀" },
  { type: "video", src: "assets/photos/07.mp4", caption: "Avt đôi ln nháa👀👀👀👀" }
];

const RAIN_TOKEN = "HAPPYNEWYEAR";
let rainColumns = [];
let rainDrops = [];
let rainActive = false;
const fontSize = 18;

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (const c of [matrixCanvas, particleCanvas]) {
    c.width = w * dpr;
    c.height = h * dpr;
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  rainColumns = Math.floor(w / fontSize);
  rainDrops = Array.from({ length: rainColumns }, () => Math.random() * -30);
}
window.addEventListener("resize", resizeCanvases);
resizeCanvases();

function drawMatrixRain() {
  if (!rainActive) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  mCtx.fillStyle = "rgba(4, 1, 7, 0.08)";
  mCtx.fillRect(0, 0, w, h);
  mCtx.font = `700 ${fontSize}px "JetBrains Mono", monospace`;
  mCtx.textBaseline = "top";
  for (let i = 0; i < rainColumns; i++) {
    const x = i * fontSize;
    const headRow = Math.floor(rainDrops[i]);
    for (let k = 0; k < 12; k++) {
      const row = headRow - k;
      if (row < 0) continue;
      const y = row * fontSize;
      if (y > h) continue;
      const char = RAIN_TOKEN[(row + i) % RAIN_TOKEN.length];
      const alpha = Math.max(0.06, 1 - k * 0.085);
      if (k === 0) mCtx.fillStyle = `rgba(255, 225, 242, ${alpha * 0.85})`;
      else if (k < 4) mCtx.fillStyle = `rgba(245, 90, 170, ${alpha * 0.72})`;
      else mCtx.fillStyle = `rgba(180, 35, 118, ${alpha * 0.65})`;
      mCtx.fillText(char, x, y);
    }
    rainDrops[i] += 0.45 + (i % 3) * 0.08;
    if (rainDrops[i] * fontSize > h + 200 && Math.random() > 0.95) {
      rainDrops[i] = Math.random() * -10;
    }
  }
}

const offCanvas = document.createElement("canvas");
const offCtx = offCanvas.getContext("2d");

class Particle {
  constructor(x, y) {
    this.x = Math.random() * window.innerWidth;
    this.y = Math.random() * window.innerHeight;
    this.tx = x;
    this.ty = y;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6;
    this.size = 3.4 + Math.random() * 1.1;
    this.spring = 0.055 + Math.random() * 0.025;
    this.friction = 0.78;
    this.phase = Math.random() * Math.PI * 2;
    this.color = "#ff5ca8";
    this.coreColor = "#fff0f7";
  }
  update(time) {
    const dx = this.tx - this.x;
    const dy = this.ty - this.y;
    const dist = Math.hypot(dx, dy);
    const wobbleAmp = dist < 14 ? 0.04 : 0.18;
    this.vx = (this.vx + dx * this.spring + Math.sin(time * 0.004 + this.phase) * wobbleAmp) * this.friction;
    this.vy = (this.vy + dy * this.spring + Math.cos(time * 0.004 + this.phase) * wobbleAmp) * this.friction;
    this.x += this.vx;
    this.y += this.vy;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = this.coreColor;
    ctx.fill();
  }
}

class DustParticle {
  constructor(x, y) {
    this.x = x + (Math.random() - 0.5) * 24;
    this.y = y + (Math.random() - 0.5) * 24;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.8 + Math.random() * 2.2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 0.7;
    this.size = 2.2 + Math.random() * 3.8;
    this.life = 0.85;
    this.decay = 0.014 + Math.random() * 0.012;
  }
  update() {
    this.vx *= 0.975;
    this.vy = this.vy * 0.975 - 0.02;
    this.x += this.vx;
    this.y += this.vy;
    this.size += 0.04;
    this.life -= this.decay;
  }
  draw(ctx) {
    if (this.life <= 0) return;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 195, 226, ${this.life * 0.34})`;
    ctx.fill();
  }
}

let particles = [];
let dustParticles = [];
let currentTargets = [];
let particleLoopId = null;

function sampleTextTargets(text) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  offCanvas.width = w;
  offCanvas.height = h;
  offCtx.clearRect(0, 0, w, h);
  let baseSize = text.length <= 2 ? Math.min(w * 0.36, 300) : text.length <= 5 ? Math.min(w * 0.22, 200) : Math.min(w * 0.165, 165);
  offCtx.fillStyle = "#fff";
  offCtx.font = `900 ${baseSize}px "Be Vietnam Pro", sans-serif`;
  offCtx.textAlign = "center";
  offCtx.textBaseline = "middle";
  offCtx.fillText(text, w / 2, h / 2);
  const img = offCtx.getImageData(0, 0, w, h).data;
  const step = Math.max(7, Math.floor(baseSize / 19));
  const targets = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (img[(y * w + x) * 4 + 3] > 128) targets.push({ x, y });
    }
  }
  for (let i = targets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [targets[i], targets[j]] = [targets[j], targets[i]];
  }
  return targets;
}

function spawnSmokeDustFromTargets(targets, amount = 75) {
  if (!targets.length) return;
  for (let i = 0; i < amount; i++) {
    const p = targets[Math.floor(Math.random() * targets.length)];
    dustParticles.push(new DustParticle(p.x, p.y));
  }
}

function morphToText(text) {
  const targets = sampleTextTargets(text);
  if (!targets.length) return targets;
  currentTargets = targets;
  for (const pt of particles) {
    pt.vx += (Math.random() - 0.5) * 12;
    pt.vy += (Math.random() - 0.5) * 12;
  }
  if (particles.length < targets.length) {
    const need = targets.length - particles.length;
    for (let i = 0; i < need; i++) particles.push(new Particle(targets[i % targets.length].x, targets[i % targets.length].y));
  } else if (particles.length > targets.length) {
    particles.length = targets.length;
  }
  const palette = text.includes("❤") ? ["#ff2e83", "#ff5ca8", "#ff8cc6"] : ["#ff5ca8", "#ff85c8", "#ff3d9a"];
  for (let i = 0; i < targets.length; i++) {
    particles[i].tx = targets[i].x;
    particles[i].ty = targets[i].y;
    particles[i].color = palette[i % palette.length];
    particles[i].coreColor = text.includes("❤") ? "#ffe6f2" : "#ffffff";
  }
  return targets;
}

function renderLoop(time = 0) {
  drawMatrixRain();
  pCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = dustParticles.length - 1; i >= 0; i--) {
    const d = dustParticles[i];
    d.update();
    d.draw(pCtx);
    if (d.life <= 0) dustParticles.splice(i, 1);
  }
  if (particles.length > 0 && currentTargets.length > 0) {
    pCtx.save();
    pCtx.fillStyle = "rgba(6, 2, 10, 0.34)";
    pCtx.shadowColor = "rgba(6, 2, 10, 0.9)";
    pCtx.shadowBlur = 24;
    for (let i = 0; i < currentTargets.length; i += 3) {
      const t = currentTargets[i];
      pCtx.beginPath();
      pCtx.arc(t.x, t.y, 12, 0, Math.PI * 2);
      pCtx.fill();
    }
    pCtx.restore();
  }
  pCtx.save();
  pCtx.shadowColor = "rgba(255, 61, 154, 0.65)";
  pCtx.shadowBlur = 5;
  for (const pt of particles) {
    pt.update(time);
    pt.draw(pCtx);
  }
  pCtx.restore();
  particleLoopId = requestAnimationFrame(renderLoop);
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

let sequenceToken = 0;

async function runSequence() {
  const token = ++sequenceToken;
  envelopeStage.classList.add("hidden");
  letterModal.classList.remove("open");
  letterModal.classList.add("hidden");
  bookModal.classList.remove("open");
  bookModal.classList.add("hidden");
  goodbyeModal.classList.remove("open");
  goodbyeModal.classList.add("hidden");
  particles = [];
  dustParticles = [];
  currentTargets = [];
  for (const item of SEQUENCE) {
    if (token !== sequenceToken) return;
    const targets = morphToText(item.text);
    await sleep(620);
    if (token !== sequenceToken) return;
    spawnSmokeDustFromTargets(targets, 70);
    await sleep(Math.max(400, item.duration - 620));
  }
  if (token !== sequenceToken) return;
  particles = [];
  currentTargets = [];
  envelopeStage.classList.remove("hidden");
}

const tracks = [
  { name: "Bài 1: track1.mp3", src: "assets/music/track1.mp3" },
  { name: "Bài 2: track2.mp3", src: "assets/music/track2.mp3" }
];
let currentTrackIndex = 0;
let volumeLevel = 0.7;
let isPlaying = false;
let usingFallbackSynth = false;
let audioCtx = null;
let gainNode = null;

const audioEl = new Audio();
audioEl.loop = true;
audioEl.volume = volumeLevel;

function setupFallbackSynth() {
  if (audioCtx) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  audioCtx = new Ctx();
  gainNode = audioCtx.createGain();
  gainNode.gain.value = volumeLevel * 0.08;
  gainNode.connect(audioCtx.destination);
  const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 880.0];
  let step = 0;
  setInterval(() => {
    if (!usingFallbackSynth || !isPlaying || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    osc.type = "triangle";
    osc.frequency.value = notes[step % notes.length];
    osc.connect(gainNode);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.25);
    step++;
  }, 420);
}

async function playCurrentTrack() {
  const track = tracks[currentTrackIndex];
  trackLabel.textContent = track.name;
  audioEl.src = track.src;
  audioEl.volume = volumeLevel;
  try {
    usingFallbackSynth = false;
    await audioEl.play();
    isPlaying = true;
  } catch {
    usingFallbackSynth = true;
    setupFallbackSynth();
    if (audioCtx && audioCtx.state === "suspended") await audioCtx.resume();
    isPlaying = true;
    trackLabel.textContent = `${track.name} (synth demo)`;
  }
  updatePlayButtonLabel();
}

function updatePlayButtonLabel() {
  togglePlayBtn.textContent = isPlaying ? "❚❚ Tạm dừng" : "▶ Phát nhạc";
}

function setVolumeFromClientX(clientX) {
  const rect = volumeBar.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  volumeLevel = ratio;
  audioEl.volume = ratio;
  if (gainNode) gainNode.gain.value = ratio * 0.08;
  const pct = Math.round(ratio * 100);
  volumeFill.style.width = `${pct}%`;
  volumeText.textContent = `${pct}%`;
  volumeBar.setAttribute("aria-valuenow", String(pct));
}

let draggingVolume = false;
volumeBar.addEventListener("pointerdown", (e) => {
  draggingVolume = true;
  volumeBar.setPointerCapture(e.pointerId);
  setVolumeFromClientX(e.clientX);
});
volumeBar.addEventListener("pointermove", (e) => {
  if (draggingVolume) setVolumeFromClientX(e.clientX);
});
volumeBar.addEventListener("pointerup", () => { draggingVolume = false; });

switchTrackBtn.addEventListener("click", () => {
  currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
  playCurrentTrack();
});

togglePlayBtn.addEventListener("click", async () => {
  if (isPlaying) {
    audioEl.pause();
    isPlaying = false;
    updatePlayButtonLabel();
  } else {
    await playCurrentTrack();
  }
});

let typingTimer = null;

function openLetter() {
  clearTimeout(typingTimer);
  recapBtn.classList.remove("is-visible");
  recapBtn.classList.add("hidden-soft");
  letterTextEl.textContent = "";
  letterScroll.scrollTop = 0;

  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  letterTextEl.appendChild(cursor);

  letterModal.classList.remove("hidden");
  requestAnimationFrame(() => letterModal.classList.add("open"));

  let i = 0;
  function typeNext() {
    if (i >= LETTER_MESSAGE.length) {
      cursor.remove();
      letterScroll.scrollTop = letterScroll.scrollHeight;
      recapBtn.classList.remove("hidden-soft");
      requestAnimationFrame(() => recapBtn.classList.add("is-visible"));
      return;
    }
    const ch = LETTER_MESSAGE[i];
    cursor.insertAdjacentText("beforebegin", ch);
    i++;
    requestAnimationFrame(() => {
      letterScroll.scrollTop = letterScroll.scrollHeight;
    });
    const delay = ch === "\n" ? 260 : ch === "." || ch === "!" || ch === "," ? 130 : 34;
    typingTimer = setTimeout(typeNext, delay);
  }
  typingTimer = setTimeout(typeNext, 280);
}

envelopeBtn.addEventListener("click", openLetter);
closeLetterBtn.addEventListener("click", () => {
  clearTimeout(typingTimer);
  letterModal.classList.remove("open");
  setTimeout(() => letterModal.classList.add("hidden"), 350);
});
replayBtn.addEventListener("click", () => {
  clearTimeout(typingTimer);
  letterModal.classList.remove("open");
  letterModal.classList.add("hidden");
  runSequence();
});

let currentPhotoIdx = 0;
let isFlipping = false;

function stopBookVideo() {
  bookVideo.pause();
  bookVideo.removeAttribute("src");
  bookVideo.load();
}

function renderPhoto(idx) {
  const item = RECAP_PHOTOS[idx];
  const numStr = String(idx + 1).padStart(2, "0");
  bookCounter.textContent = `${idx + 1} / ${RECAP_PHOTOS.length}`;
  bookCaption.textContent = item.caption || "";

  stopBookVideo();
  bookPlaceholder.classList.add("hidden");
  bookImg.classList.add("hidden");
  bookVideo.classList.add("hidden");

  if (item.type === "video") {
    bookVideo.onerror = () => {
      bookVideo.classList.add("hidden");
      bookPlaceholder.classList.remove("hidden");
      bookPlaceholder.querySelector(".ph-num").textContent = numStr;
      bookPlaceholder.querySelector(".ph-text").textContent = `Thả video vào ${item.src}`;
    };
    bookVideo.src = item.src;
    bookVideo.classList.remove("hidden");
    bookVideo.play().catch(() => {});
  } else {
    bookImg.onerror = () => {
      bookImg.classList.add("hidden");
      bookPlaceholder.classList.remove("hidden");
      bookPlaceholder.querySelector(".ph-num").textContent = numStr;
      bookPlaceholder.querySelector(".ph-text").textContent = `Thả ảnh vào ${item.src}`;
    };
    bookImg.src = item.src;
    bookImg.classList.remove("hidden");
  }

  prevPageBtn.disabled = idx === 0;
  nextPageBtn.disabled = idx === RECAP_PHOTOS.length - 1;
  toGoodbyeBtn.classList.toggle("hidden", idx !== RECAP_PHOTOS.length - 1);
}

function goToPhoto(targetIdx) {
  if (isFlipping) return;
  if (targetIdx < 0 || targetIdx >= RECAP_PHOTOS.length || targetIdx === currentPhotoIdx) return;
  isFlipping = true;
  const dirClass = targetIdx > currentPhotoIdx ? "flip-next" : "flip-prev";
  bookPage.classList.add(dirClass);
  setTimeout(() => {
    currentPhotoIdx = targetIdx;
    renderPhoto(currentPhotoIdx);
    bookPage.classList.remove(dirClass);
    isFlipping = false;
  }, 240);
}

recapBtn.addEventListener("click", () => {
  letterModal.classList.remove("open");
  setTimeout(() => {
    letterModal.classList.add("hidden");
    currentPhotoIdx = 0;
    renderPhoto(0);
    bookModal.classList.remove("hidden");
    requestAnimationFrame(() => bookModal.classList.add("open"));
  }, 260);
});

prevPageBtn.addEventListener("click", () => goToPhoto(currentPhotoIdx - 1));
nextPageBtn.addEventListener("click", () => goToPhoto(currentPhotoIdx + 1));

let swipeStartX = null;
bookViewport.addEventListener("pointerdown", (e) => { swipeStartX = e.clientX; });
bookViewport.addEventListener("pointerup", (e) => {
  if (swipeStartX === null) return;
  const deltaX = e.clientX - swipeStartX;
  swipeStartX = null;
  if (Math.abs(deltaX) > 45) {
    if (deltaX < 0) goToPhoto(currentPhotoIdx + 1);
    else goToPhoto(currentPhotoIdx - 1);
  }
});

let noClickCount = 0;
const MAX_NO_CLICKS = 6;

function resetGoodbyeState() {
  noClickCount = 0;
  yesBtn.style.transform = "scale(1)";
  noBtn.style.transform = "scale(1)";
  noBtn.style.opacity = "1";
  noBtn.classList.remove("hidden");
  gbActions.classList.remove("hidden");
  giftReveal.classList.add("hidden");
}

toGoodbyeBtn.addEventListener("click", () => {
  stopBookVideo();
  bookModal.classList.remove("open");
  setTimeout(() => {
    bookModal.classList.add("hidden");
    resetGoodbyeState();
    goodbyeModal.classList.remove("hidden");
    requestAnimationFrame(() => goodbyeModal.classList.add("open"));
  }, 260);
});

noBtn.addEventListener("click", () => {
  noClickCount++;
  yesBtn.style.transform = `scale(${1 + noClickCount * 0.14})`;
  if (noClickCount >= MAX_NO_CLICKS) {
    noBtn.style.opacity = "0";
    noBtn.style.transform = "scale(0)";
    setTimeout(() => noBtn.classList.add("hidden"), 250);
  } else {
    noBtn.style.transform = `scale(${Math.max(0.18, 1 - noClickCount * 0.145)})`;
    noBtn.style.opacity = String(Math.max(0.25, 1 - noClickCount * 0.12));
  }
});

yesBtn.addEventListener("click", () => {
  gbActions.classList.add("hidden");
  giftReveal.classList.remove("hidden");
});

gbReplayBtn.addEventListener("click", () => {
  goodbyeModal.classList.remove("open");
  goodbyeModal.classList.add("hidden");
  runSequence();
});

startBtn.addEventListener("click", async () => {
  introOverlay.classList.add("fade-out");
  setTimeout(() => introOverlay.classList.add("hidden"), 650);
  audioHud.classList.remove("hidden");
  rainActive = true;
  if (!particleLoopId) renderLoop();
  await playCurrentTrack();
  runSequence();
});