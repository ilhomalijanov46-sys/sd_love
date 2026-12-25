/* Фразы */
const texts = [
    "Ты была самым тёплым человеком в моей жизни.",
    "Тогда казалось, что с каждым днём я любил тебя всё сильнее.",
    "С тобой даже тишина была уютной.",
    "Ты вдохновляла меня замечать хорошее даже в самых обычных днях.",
    "Рядом с тобой я был счастлив.",
    "В наших простых, тихих моментах было столько нежности.",
    "Я до сих пор помню, как мы смеялись над тем, чего больше никто бы не понял.",
    "Спасибо за время, когда мы были вместе. Береги себя."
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
