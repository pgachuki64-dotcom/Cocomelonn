/* ============================================
   EDIT THIS SECTION TO PERSONALIZE THE SITE
   ============================================ */
const CONFIG = {
  // The date and time Lucy said YES (year, month, day, hour, minute)
  // NOTE: month is 0-based in JavaScript (0 = January, 11 = December)
  yesDate: new Date(2026, 10, 25, 23, 17, 0),

  // Your letter. Use \n for a new line.
  letter:
    "Thank you for saying yes.\n\n" +
    "Those three little letters changed my whole world. When I asked, my heart was racing, " +
    "and when you answered, it felt like everything finally made sense.\n\n" +
    "You are the calm in my chaos, the laughter in my day, and the person I want to " +
    "share every moment with. I promise to love you, respect you, and cherish you " +
    "for as long as you'll let me.\n\n" +
    "Thank you for choosing me, Lucy. I will never take it for granted.",

  // Messages shown when she clicks the final button
  loveMessages: [
    "I love you too, Lucy! 💖",
    "You are my everything. 🌹",
    "Forever and always. ♾️",
    "Best yes of my life. 💍",
    "You make my heart smile. 😍"
  ]
};

/* ============================================
   FLOATING HEARTS
   ============================================ */
const heartsBox = document.getElementById("hearts");
const heartSymbols = ["❤️", "💖", "💕", "💗", "🌸", "✨"];

function spawnHeart() {
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 26 + "px";
  h.style.animationDuration = 6 + Math.random() * 6 + "s";
  heartsBox.appendChild(h);
  setTimeout(() => h.remove(), 12500);
}
setInterval(spawnHeart, 600);

/* ============================================
   COUNTER SINCE SHE SAID YES
   ============================================ */
function updateCounter() {
  let diff = Math.max(0, Date.now() - CONFIG.yesDate.getTime());
  const s = Math.floor(diff / 1000);
  document.getElementById("days").textContent = Math.floor(s / 86400);
  document.getElementById("hours").textContent = Math.floor((s % 86400) / 3600);
  document.getElementById("minutes").textContent = Math.floor((s % 3600) / 60);
  document.getElementById("seconds").textContent = s % 60;
}
updateCounter();
setInterval(updateCounter, 1000);

/* ============================================
   TYPEWRITER LETTER (starts when scrolled into view)
   ============================================ */
const typedEl = document.getElementById("typed");
let typingStarted = false;

function typeLetter() {
  if (typingStarted) return;
  typingStarted = true;
  let i = 0;
  const text = CONFIG.letter;
  const timer = setInterval(() => {
    typedEl.textContent += text.charAt(i++);
    if (i >= text.length) {
      clearInterval(timer);
      typedEl.classList.add("done");
    }
  }, 35);
}

/* ============================================
   SCROLL REVEAL
   ============================================ */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.id === "letter") typeLetter();
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ============================================
   FINAL BUTTON: heart burst + message
   ============================================ */
const loveBtn = document.getElementById("loveBtn");
const loveMsg = document.getElementById("loveMsg");
let msgIndex = 0;

loveBtn.addEventListener("click", () => {
  loveMsg.textContent = CONFIG.loveMessages[msgIndex % CONFIG.loveMessages.length];
  msgIndex++;
  for (let i = 0; i < 25; i++) setTimeout(spawnHeart, i * 40);
});

/* Hero button also bursts hearts */
document.getElementById("startBtn").addEventListener("click", () => {
  for (let i = 0; i < 15; i++) setTimeout(spawnHeart, i * 50);
});
