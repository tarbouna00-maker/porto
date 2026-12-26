/* PORTO — js/05-audio.js */
/* BACKGROUND MUSIC */

document.addEventListener("click", function () {
    const music = document.getElementById("bgMusic");

    if (!music) return;

    music.volume = 0.5;
    music.play().catch(console.error);
}, { once: true, capture: true });


/* CLICK SOUND */

const clickAudio = new (
    window.AudioContext || window.webkitAudioContext
)();

document.addEventListener("click", (e) => {

    if (!e.target.closest("button, a, [role='button'], .btn")) return;

    clickAudio.resume();

    const sound = clickAudio.createOscillator();
    const volume = clickAudio.createGain();
    const now = clickAudio.currentTime;

    sound.type = "sine";

    sound.frequency.setValueAtTime(850, now);
    sound.frequency.exponentialRampToValueAtTime(250, now + 0.15);

    volume.gain.setValueAtTime(0.3, now);
    volume.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    sound.connect(volume);
    volume.connect(clickAudio.destination);

    sound.start(now);
    sound.stop(now + 0.2);

}, true);
(() => {
    const music = document.getElementById("bgMusic");
    const toggle = document.getElementById("musicToggle");

    toggle.addEventListener("click", () => {
        music.muted = !music.muted;
        toggle.textContent = music.muted ? "🔇" : "🔊";
        toggle.setAttribute("aria-label",
            music.muted ? "Unmute music" : "Mute music");
    });
})();
