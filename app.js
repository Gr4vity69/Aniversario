/* app.js */

// --- CONFIGURATION ---
const CONFIG = {
    decayRates: {
        hunger: 2,       // Points lost per tick (approx 1 min in real game, fast for demo)
        hygiene: 1,
        energy: 0.5,
        happiness: 1
    },
    tickRate: 5000,      // Game loop every 5 seconds
    saveKey: 'syntaxPet_v1',
    levels: {
        1: { name: 'egg', xp: 0 },
        2: { name: 'baby', xp: 100 },
        3: { name: 'teen', xp: 300 },
        4: { name: 'adult', xp: 1000 }
    }
};

// --- STATE ---
let state = {
    identity: {
        name: "Glitchy",
        born: Date.now()
    },
    stats: {
        fullness: 100,  // 100 = Full, 0 = Starving
        hygiene: 100,   // 100 = Clean, 0 = Dirty
        energy: 100,    // 100 = Rested, 0 = Exhausted
        happiness: 100  // 100 = Happy, 0 = Sad
    },
    progress: {
        xp: 0,
        level: 1
    },
    system: {
        lastSave: Date.now()
    }
};

let gameLoopId;

// --- DOM ELEMENTS ---
const ui = {
    level: document.getElementById('level-indicator'),
    healthBar: document.getElementById('health-bar'),
    petSprite: document.getElementById('pet-sprite'),
    bubbleContainer: document.getElementById('bubble-container'),
    modals: {
        quiz: document.getElementById('quiz-modal'),
        msg: document.getElementById('message-modal')
    },
    quiz: {
        title: document.getElementById('quiz-title'),
        question: document.getElementById('quiz-question'),
        snippet: document.getElementById('code-snippet'),
        options: document.getElementById('quiz-options')
    },
    msg: {
        title: document.getElementById('msg-title'),
        text: document.getElementById('msg-text')
    }
};

// --- ENGINE ---

function init() {
    loadGame();
    startGameLoop();
    render();

    // Bind Controls
    document.getElementById('btn-feed').onclick = () => startQuiz('feed');
    document.getElementById('btn-clean').onclick = () => startQuiz('clean');
    document.getElementById('btn-train').onclick = () => startQuiz('train');
    document.getElementById('btn-sleep').onclick = () => toggleSleep();

    // Close modals on outside click (optional) or form submit
}

function startGameLoop() {
    if (gameLoopId) clearInterval(gameLoopId);
    gameLoopId = setInterval(tick, CONFIG.tickRate);
}

function tick() {
    // Decay stats
    decay('fullness', CONFIG.decayRates.hunger);
    decay('hygiene', CONFIG.decayRates.hygiene);
    decay('happiness', CONFIG.decayRates.happiness);

    // Energy recovery or decay
    // (Simplified: decays if awake)
    decay('energy', CONFIG.decayRates.energy);

    checkLevelUp();
    saveGame();
    render();
}

function decay(stat, amount) {
    state.stats[stat] = Math.max(0, state.stats[stat] - amount);
}

function checkLevelUp() {
    const currentLvl = state.progress.level;
    const nextLvlThreshold = CONFIG.levels[currentLvl + 1]?.xp;

    if (nextLvlThreshold && state.progress.xp >= nextLvlThreshold) {
        state.progress.level++;
        showNotification("LEVEL UP!", "¡Tu mascota ha evolucionado!");
        playSound('levelup');
    }
}

// --- PERSISTENCE ---

function saveGame() {
    state.system.lastSave = Date.now();
    localStorage.setItem(CONFIG.saveKey, JSON.stringify(state));
}

function loadGame() {
    const saved = localStorage.getItem(CONFIG.saveKey);
    if (saved) {
        const loadedState = JSON.parse(saved);
        // Delta Time Calculation
        const now = Date.now();
        const diffMs = now - loadedState.system.lastSave;
        const ticksMissed = Math.floor(diffMs / CONFIG.tickRate);

        // Apply offline decay
        if (ticksMissed > 0) {
            console.log(`Simulating ${ticksMissed} missed ticks...`);
            // We apply a capped decay to avoid instant death
            const decayFactor = Math.min(ticksMissed, 100); // Max 100 ticks impact

            loadedState.stats.fullness = Math.max(0, loadedState.stats.fullness - (CONFIG.decayRates.hunger * decayFactor));
            loadedState.stats.hygiene = Math.max(0, loadedState.stats.hygiene - (CONFIG.decayRates.hygiene * decayFactor));
            loadedState.stats.energy = Math.max(0, loadedState.stats.energy - (CONFIG.decayRates.energy * decayFactor));

            showNotification("Bienvenido", `Tu mascota te extrañó por ${Math.floor(diffMs/60000)} minutos.`);
        }

        state = loadedState;
    }
}

// --- RENDERING ---

function render() {
    // 1. Level & Health
    ui.level.innerText = `Lvl ${state.progress.level}`;

    // Calculate overall health (average of stats)
    const avgHealth = (state.stats.fullness + state.stats.hygiene + state.stats.happiness + state.stats.energy) / 4;
    ui.healthBar.value = avgHealth;

    // Colorize health bar
    ui.healthBar.className = `nes-progress ${avgHealth > 50 ? 'is-success' : avgHealth > 20 ? 'is-warning' : 'is-error'}`;

    // 2. Sprite Evolution
    const form = CONFIG.levels[state.progress.level]?.name || 'egg';
    ui.petSprite.className = `pixel-pet ${form}`;

    // 3. Mood Overrides (if very unhappy or dirty)
    if (state.stats.fullness < 20 || state.stats.happiness < 20) {
       ui.petSprite.classList.add('anim-shake');
    }
}

function showBubble(text, color = '#fff') {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.innerText = text;
    bubble.style.color = color; // For text inside bubble? No, usually bubble bg. Let's keep simple.
    ui.bubbleContainer.appendChild(bubble);
    setTimeout(() => bubble.remove(), 2000);
}

function showNotification(title, text) {
    ui.msg.title.innerText = title;
    ui.msg.text.innerText = text;
    ui.modals.msg.showModal();
}

// --- GAMEPLAY MECHANICS ---

function startQuiz(actionType) {
    // Select question based on level
    const availableQuestions = QUESTIONS_DB.filter(q => q.level <= state.progress.level + 1); // Allow slightly harder
    if (availableQuestions.length === 0) return;

    const q = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];

    // Setup Modal
    ui.quiz.title.innerText = actionType.toUpperCase();
    ui.quiz.question.innerText = q.question;
    ui.quiz.snippet.innerText = q.snippet;

    // Generate Buttons
    ui.quiz.options.innerHTML = '';
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'nes-btn is-primary quiz-btn';
        btn.innerText = opt;
        btn.onclick = () => handleAnswer(opt, q, actionType);
        ui.quiz.options.appendChild(btn);
    });

    ui.modals.quiz.showModal();
}

function handleAnswer(selected, question, actionType) {
    ui.modals.quiz.close();

    if (selected === question.answer) {
        // Success
        showBubble("+XP", "green");
        handleSuccessAction(actionType, question.xp);
        playSound('success');
    } else {
        // Fail
        showBubble("ERROR", "red");
        handleFailAction();
        playSound('fail');
        navigator.vibrate(200); // Haptic
    }
    render();
    saveGame();
}

function handleSuccessAction(type, xp) {
    state.progress.xp += xp;
    state.stats.happiness = Math.min(100, state.stats.happiness + 10);

    if (type === 'feed') {
        state.stats.fullness = Math.min(100, state.stats.fullness + 30);
        animatePet('eating');
    } else if (type === 'clean') {
        state.stats.hygiene = Math.min(100, state.stats.hygiene + 40);
        animatePet('happy');
    } else if (type === 'train') {
        state.stats.energy = Math.max(0, state.stats.energy - 10); // Training tires you
        state.progress.xp += 10; // Bonus XP
    }
}

function handleFailAction() {
    state.stats.happiness = Math.max(0, state.stats.happiness - 10);
    animatePet('shake');
}

function toggleSleep() {
    // Simple implementation: Instant nap
    state.stats.energy = 100;
    state.stats.fullness = Math.max(0, state.stats.fullness - 20); // Wake up hungry
    showBubble("ZZZ...", "blue");
    saveGame();
    render();
}

function animatePet(animClass) {
    ui.petSprite.classList.add(`anim-${animClass}`);
    setTimeout(() => {
        ui.petSprite.classList.remove(`anim-${animClass}`);
    }, 1000);
}

function playSound(type) {
    // Placeholder for sound logic
    // const audio = new Audio(`assets/${type}.mp3`);
    // audio.play();
}

// Start
window.onload = init;
