const startBtn = document.getElementById("start-btn");
const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const finalScreen = document.getElementById("final-screen");

const imagesContainer = document.getElementById("images-container");
const powerBar = document.getElementById("power-bar");

/* ===== МУЗИКА ===== */
const bgMusic = document.getElementById("bg-music");
const greetingMusic = document.getElementById("greeting-music");

/* встановлюємо гучність на 60% (40% тихіше) */
bgMusic.volume = 0.3;
greetingMusic.volume = 0.3;

let power = 0;
let round = 0;
const MAX_ROUNDS = 10;

/* ===== НАСМІШЛИВІ КОМЕНТАРІ ===== */
const comments = {
    15: [
        "ОГО. Це було НАДПОТУЖНО! 😎",
        "Потужно. Система трохи злякалась.",
        "Так, оце ПОТУЖНІСТЬ. Видно здалеку."
    ],
    5: [
        "Ну… частково 👍",
        "Рухаєщся в правильному напрямку.",
        "Майже потужно. Майже..."
    ],
    0: [
        "Слабенько 😏",
        "Це була не потужність, це була зрада.",
        "Я розчарований.",
        "Можеш краще. Напевно."
    ]
};

/* ===== КАРТИНКИ (40 шт) ===== */
/* Схема: e{раунд}-p{потужність}
 * p15 = +15% потужності
 * p5 = +5% потужності
 * p0 = +0% потужності
 */
const imagePool = [
    /* Раунд 1 */
    "images/e1-p15.jpg",
    "images/e1-p5.jpg",
    "images/e1-p0.jpg",
    "images/e1-p00.jpg",
    /* Раунд 2 */
    "images/e2-p15.jpg",
    "images/e2-p5.jpg",
    "images/e2-p0.jpg",
    "images/e2-p00.jpg",
    /* Раунд 3 */
    "images/e3-p15.jpg",
    "images/e3-p5.jpg",
    "images/e3-p0.jpg",
    "images/e3-p00.jpg",
    /* Раунд 4 */
    "images/e4-p15.jpg",
    "images/e4-p5.jpg",
    "images/e4-p0.jpg",
    "images/e4-p00.jpg",
    /* Раунд 5 */
    "images/e5-p15.jpg",
    "images/e5-p5.jpg",
    "images/e5-p0.jpg",
    "images/e5-p00.jpg",
    /* Раунд 6 */
    "images/e6-p15.jpg",
    "images/e6-p5.jpg",
    "images/e6-p0.jpg",
    "images/e6-p00.jpg",
    /* Раунд 7 */
    "images/e7-p15.jpg",
    "images/e7-p5.jpg",
    "images/e7-p0.jpg",
    "images/e7-p00.jpg",
    /* Раунд 8 */
    "images/e8-p15.jpg",
    "images/e8-p5.jpg",
    "images/e8-p0.jpg",
    "images/e8-p00.jpg",
    /* Раунд 9 */
    "images/e9-p15.jpg",
    "images/e9-p5.jpg",
    "images/e9-p0.jpg",
    "images/e9-p00.jpg",
    /* Раунд 10 */
    "images/e10-p15.jpg",
    "images/e10-p5.jpg",
    "images/e10-p0.jpg",
    "images/e10-p00.jpg"
];

/* ===== СТАРТ ===== */
startBtn.addEventListener("click", () => {
    startScreen.classList.remove("active");
    gameScreen.classList.add("active");

    /* вмикаємо фонову музику */
    bgMusic.play().catch(error => console.log("Не вдалось включити музику:", error));

    power = 0;
    round = 0;
    updateBar();
    nextRound();
});

/* ===== ПРОГРЕС БАР ===== */
function updateBar() {
    powerBar.style.width = power + "%";
    powerBar.textContent = power + "%";
}

/* ===== РАНДОМ ===== */
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

/* ===== ВИТЯГУВАННЯ ПОТУЖНОСТІ З НАЗВИ ФОТО ===== */
function getPowerFromFilename(filename) {
    const match = filename.match(/-p(\d+)/);
    return match ? parseInt(match[1]) : 0;
}

/* ===== ВИБІР КОМЕНТАРЯ ===== */
function getComment(value) {
    const list = comments[value];
    return list[Math.floor(Math.random() * list.length)];
}

/* ===== РАУНД ===== */
function nextRound() {
    if (power >= 100 || round >= MAX_ROUNDS) {
        finishGame();
        return;
    }

    round++;

    imagesContainer.innerHTML = "";

    /* беремо 4 картинки */
    let imgs = imagePool.splice(0, 4);
    
    /* перемішуємо картинки в кожному раунді */
    imgs = shuffle(imgs);

    imgs.forEach((src, index) => {
        const card = document.createElement("div");
        card.className = "image-card";

        const img = document.createElement("img");
        img.src = src;
        img.style.width = "100%";
        img.style.height = "100%";
        img.style.objectFit = "cover";
        img.style.borderRadius = "14px";

        card.appendChild(img);

        /* витягуємо потужність з назви файла */
        const power_value = getPowerFromFilename(src);
        
        card.addEventListener("click", () => {
            handlePick(power_value);
        });

        imagesContainer.appendChild(card);
    });
}

/* ===== КЛІК ПО КАРТИНЦІ ===== */
function handlePick(value) {
    power += value;
    if (power > 100) power = 100;

    updateBar();

    showComment(getComment(value));

    setTimeout(() => {
        nextRound();
    }, 1200);
}

/* ===== ПОКАЗ КОМЕНТАРЯ ===== */
function showComment(text) {
    const msg = document.createElement("div");
    msg.textContent = text;

    msg.style.marginTop = "15px";
    msg.style.fontSize = "20px";
    msg.style.opacity = "0";
    msg.style.transition = "0.4s";

    imagesContainer.after(msg);

    requestAnimationFrame(() => msg.style.opacity = "1");

    setTimeout(() => {
        msg.remove();
    }, 1100);
}

/* ===== ФІНАЛ ===== */
function finishGame() {
    gameScreen.classList.remove("active");
    finalScreen.classList.add("active");

    /* зупиняємо фонову музику та вмикаємо привітання */
    bgMusic.pause();
    bgMusic.currentTime = 0;
    
    greetingMusic.play().catch(error => console.log("Не вдалось включити музику привітання:", error));

    /* показуємо екран привітання через 2 секунди */
    setTimeout(() => {
        finalScreen.classList.remove("active");
        const greetingScreen = document.getElementById("greeting-screen");
        greetingScreen.classList.add("active");
        initConfettiAndFireworks();
    }, 2000);
}

/* ===== КОНФЕТІ ТА САЛЮТИ ===== */
function initConfettiAndFireworks() {
    const canvas = document.getElementById("confetti-canvas");
    const ctx = canvas.getContext("2d");
    
    const parent = canvas.parentElement;
    canvas.width = parent.offsetWidth;
    canvas.height = parent.offsetHeight;

    const confetti = [];
    const fireworks = [];

    /* Створення конфеті */
    function createConfetti() {
        for (let i = 0; i < 30; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 6 + 4,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 3,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 20,
                color: ['#ff6b00', '#ffd700', '#ffeb99', '#ff9900', '#fff'][Math.floor(Math.random() * 5)],
                opacity: 1
            });
        }
    }

    /* Створення салютів */
    function createFireworks(x, y) {
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            fireworks.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * (Math.random() * 5 + 3),
                vy: Math.sin(angle) * (Math.random() * 5 + 3),
                size: Math.random() * 4 + 2,
                color: ['#ff6b00', '#ffd700', '#ffeb99', '#ff9900'][Math.floor(Math.random() * 4)],
                opacity: 1,
                life: 1
            });
        }
    }

    /* Анімація */
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        /* Малюємо та оновлюємо конфеті */
        for (let i = confetti.length - 1; i >= 0; i--) {
            const p = confetti[i];
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            p.opacity -= 0.01;
            p.vy += 0.1; /* гравітація */

            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();

            if (p.opacity <= 0 || p.y > canvas.height) {
                confetti.splice(i, 1);
            }
        }

        /* Малюємо та оновлюємо салюти */
        for (let i = fireworks.length - 1; i >= 0; i--) {
            const p = fireworks[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;
            p.opacity = p.life;
            p.vy += 0.15; /* гравітація */

            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (p.life <= 0) {
                fireworks.splice(i, 1);
            }
        }

        requestAnimationFrame(animate);
    }

    /* Запускаємо анімацію */
    animate();

    /* Постійно додаємо конфеті */
    let confettiInterval = setInterval(() => {
        createConfetti();
    }, 200);

    /* Салюти на разі - запускаємо їх кілька разів */
    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            createFireworks(
                Math.random() * canvas.width,
                Math.random() * (canvas.height / 2) + 50
            );
        }, i * 300);
    }

    /* Потім салюти повторюються кожні 2 секунди */
    let fireworksInterval = setInterval(() => {
        createFireworks(
            Math.random() * canvas.width,
            Math.random() * (canvas.height / 2) + 50
        );
    }, 2000);
}