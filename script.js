/* Фразы */
const texts = [
    "Ты — мой самый тёплый человек",
    "Я люблю тебя больше с каждым днём",
    "С тобой даже тишина становится уютной",
    "Ты — моё вдохновение",
    "Ты — моё счастье",
    "Ты — моя нежность",
    "Ты — моё навсегда"
];

let index = 0;
const textEl = document.getElementById("text");

function showText() {
    textEl.style.opacity = 0;
    setTimeout(() => {
        textEl.textContent = texts[index];
        textEl.style.opacity = 1;
        index = (index + 1) % texts.length;
    }, 800);
}

showText();
setInterval(showText, 6000);

/* Музыка */
const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("bg-music");

let playing = false;

musicBtn.addEventListener("click", () => {
    if (!playing) {
        music.play();
        musicBtn.style.background = "rgba(255,255,255,0.30)";
    } else {
        music.pause();
        musicBtn.style.background = "rgba(255,255,255,0.15)";
    }
    playing = !playing;
});
