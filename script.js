// INTRO
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("intro").classList.add("fade-out");
    }, 4000);
});

// AUDIO
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");

playBtn.onclick = () => {
    audio.play();
    playBtn.style.display = "none";
    pauseBtn.style.display = "inline-block";
};

pauseBtn.onclick = () => {
    audio.pause();
    pauseBtn.style.display = "none";
    playBtn.style.display = "inline-block";
};

// POPUP + ALERT COMBO
const modal = document.getElementById("modal");
const magicBtn = document.getElementById("magicBtn");
const closeModal = document.getElementById("closeModal");
const closeBtn = document.getElementById("closeBtn");
const modalText = document.getElementById("modalText");

magicBtn.addEventListener("click", () => {

    // INPUT NAMA (ALERT STYLE)
    let nama = prompt("Masukkan nama kamu:");

    if (!nama || nama.trim() === "") {
        nama = "Guest";
    }

    // EFEK MAGIC
    document.body.style.filter = "brightness(1.5)";
    setTimeout(() => {
        document.body.style.filter = "brightness(1)";
    }, 200);

    // ISI POPUP
    modalText.innerHTML = `Welcome, <b>${nama}</b>! <br> Let the Frozen Magic begin!`;

    // TAMPILKAN
    modal.style.display = "flex";
});

// CLOSE
closeModal.onclick = () => modal.style.display = "none";
closeBtn.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};

// SNOW
const snowBack = document.querySelector(".snow-back");
const snowFront = document.querySelector(".snow-front");

function createSnow(container) {
    const snow = document.createElement("div");
    snow.classList.add("snowflake");

    snow.style.left = Math.random() * window.innerWidth + "px";

    const size = Math.random() * 6 + 2;
    snow.style.width = size + "px";
    snow.style.height = size + "px";

    const duration = Math.random() * 5 + 3;
    snow.style.animationDuration = duration + "s";

    container.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);
}

setInterval(() => createSnow(snowBack), 120);
setInterval(() => createSnow(snowFront), 60);