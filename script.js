/* Фразы */
const originalTexts = [
    "Ты — мой самый тёплый человек",
    "Я люблю тебя больше с каждым днём",
    "С тобой даже тишина становится уютной",
    "Ты — моё вдохновение",
    "Ты — моё счастье",
    "Ты — моя нежность",
    "Ты — моё навсегда"
];

const currentTexts = [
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
const texts = document.body.classList.contains("memories") ? originalTexts : currentTexts;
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

function syncMusicButton() {
    musicBtn.setAttribute("aria-pressed", String(!music.paused && !music.ended && !music.error));
}

music.addEventListener("play", syncMusicButton);
music.addEventListener("pause", syncMusicButton);
music.addEventListener("ended", syncMusicButton);
music.addEventListener("error", syncMusicButton);

musicBtn.addEventListener("click", async () => {
    if (!music.paused) {
        music.pause();
        return;
    }

    try {
        await music.play();
    } catch (error) {
        syncMusicButton();
        console.warn("Не удалось воспроизвести музыку", error);
    }
});
