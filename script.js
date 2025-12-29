let startTime = 0;
let elapsedTime = 0;
let timer = null;
let running = false;
let lapCount = 0;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapsContainer = document.getElementById("lapsContainer");
const darkToggle = document.getElementById("darkModeToggle");
const modeIcon = document.getElementById("modeIcon");
const bg = document.getElementById("animatedBg");

const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");


for (let i = 0; i < 14; i++) {
    const b = document.createElement("div");
    b.className = "bubble";
    const s = Math.random() * 80 + 40;
    b.style.width = b.style.height = s + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.top = Math.random() * 100 + "%";
    bg.appendChild(b);
}


modeIcon.innerHTML = `
<path fill="white"
d="M21.64 13a1 1 0 0 0-1.05-.14
8.05 8.05 0 0 1-3.37.73
8.15 8.15 0 0 1-8.15-8.15
8.59 8.59 0 0 1 .25-2
1 1 0 0 0-1.33-1.16
A10 10 0 1 0 22 14.05
a1 1 0 0 0-.36-1.05z"/>`;

darkToggle.onclick = () => {
    document.body.classList.toggle("dark-mode");
};


function format(ms) {
    let t = Math.floor(ms / 10);
    const ms60 = t % 60;
    const sec = Math.floor(t / 60) % 60;
    const min = Math.floor(t / 3600) % 60;
    const hr = Math.floor(t / 216000);

    return `${String(hr).padStart(2,"0")}:${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}<span class="milliseconds">.${String(ms60).padStart(2,"0")}</span>`;
}

function update() {
    elapsedTime = Date.now() - startTime;
    timeDisplay.innerHTML = format(elapsedTime);

    let t = Math.floor(elapsedTime / 10);
    const sec = Math.floor(t / 60) % 60;
    const min = Math.floor(t / 3600) % 60;
    const hr = Math.floor(t / 216000);

    secondHand.style.transform = `rotate(${sec * 6 - 90}deg)`;
    minuteHand.style.transform = `rotate(${min * 6 - 90}deg)`;
    hourHand.style.transform = `rotate(${(hr % 12) * 30 + min * 0.5 - 90}deg)`;
}


startBtn.onclick = () => {
    startTime = Date.now() - elapsedTime;
    timer = setInterval(update, 10);
    running = true;

    startBtn.disabled = true;
    pauseBtn.disabled = false;
    lapBtn.disabled = false;
    lapBtn.classList.remove("disabled");
};

pauseBtn.onclick = () => {
    clearInterval(timer);
    running = false;

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    lapBtn.classList.add("disabled");
};

resetBtn.onclick = () => {
    clearInterval(timer);
    elapsedTime = 0;
    lapCount = 0;
    running = false;

    timeDisplay.innerHTML = '00:00:00<span class="milliseconds">.00</span>';
    lapsContainer.innerHTML = '<div class="no-laps">No laps recorded</div>';

    secondHand.style.transform =
    minuteHand.style.transform =
    hourHand.style.transform = "rotate(-90deg)";

    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    lapBtn.classList.add("disabled");
};

lapBtn.onclick = () => {
    if (!running) return;

    lapCount++;
    if (lapsContainer.querySelector(".no-laps")) lapsContainer.innerHTML = "";

    const lap = document.createElement("div");
    lap.className = "lap-item";
    lap.innerHTML = `
        <span>Lap ${lapCount}</span>
        <span>${format(elapsedTime)}</span>
        <button class="delete-lap">
            <svg viewBox="0 0 24 24" width="18">
                <path fill="currentColor"
                d="M9 3h6l1 2h5v2H3V5h5l1-2zm1 6h2v9h-2V9zm4 0h2v9h-2V9z"/>
            </svg>
        </button>
    `;

    lap.querySelector(".delete-lap").onclick = () => {
        lap.remove();
        if (!lapsContainer.children.length) {
            lapsContainer.innerHTML = '<div class="no-laps">No laps recorded</div>';
            lapCount = 0;
        }
    };

    lapsContainer.prepend(lap);
};
