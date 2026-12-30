const $ = (id) => document.getElementById(id);

const defaults = {
  name: "Мурзик",
  coins: 100,
  hunger: 85,
  mood: 90,
  energy: 70,
  clean: 95,
  xp: 0,
  level: 1
};

let state = {
  ...defaults,
  ...JSON.parse(localStorage.getItem("pixelCatSave") || "{}")
};

let activeSpriteState = "idle";
let spriteTimer = null;

const clamp = (n) => Math.max(0, Math.min(100, n));

function save() {
  localStorage.setItem("pixelCatSave", JSON.stringify(state));
}

function drawSceneSprites() {
  window.Sprites?.drawAvatar($("avatarCanvas"));
  window.Sprites?.drawPlant($("plantCanvas"));
  window.Sprites?.drawToy($("toyCanvas"));
  window.Sprites?.drawCat($("catCanvas"), activeSpriteState);
}

function setSpriteState(nextState, durationMs = 0) {
  clearTimeout(spriteTimer);
  activeSpriteState = nextState;
  window.Sprites?.drawCat($("catCanvas"), activeSpriteState);

  if (durationMs > 0) {
    spriteTimer = setTimeout(() => {
      activeSpriteState = "idle";
      window.Sprites?.drawCat($("catCanvas"), activeSpriteState);
    }, durationMs);
  }
}

function render() {
  $("petName").textContent = state.name;
  $("coins").textContent = state.coins;
  $("level").textContent = state.level;
  $("levelFoot").textContent = state.level;
  $("xp").textContent = state.xp;

  for (const key of ["hunger", "mood", "energy", "clean"]) {
    const val = Math.round(state[key]);
    $(key).textContent = `${val}%`;
    $(`${key}Bar`).style.width = `${val}%`;
  }

  $("xpBar").style.width = `${state.xp % 100}%`;
  save();
}

function say(text, moodClass = "", speechText = "") {
  $("message").textContent = text;
  if (speechText) {
    $("speech").textContent = speechText;
  }

  const cat = $("catWrap");
  cat.classList.remove("happy", "sleeping", "eating");
  if (moodClass) {
    void cat.offsetWidth;
    cat.classList.add(moodClass);
  }
}

function gainXP(n) {
  state.xp += n;
  while (state.xp >= 100) {
    state.xp -= 100;
    state.level++;
    setSpriteState("happy", 1800);
    say("Ура! Новый уровень!", "happy", "Новый уровень!");
  }
}

document.querySelectorAll("[data-action]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const a = btn.dataset.action;

    if (a === "feed") {
      if (state.coins < 5) {
        say("Нужно ещё монеток на корм", "", "Мало монет...");
        return;
      }
      state.coins -= 5;
      state.hunger = clamp(state.hunger + 18);
      state.mood = clamp(state.mood + 3);
      gainXP(8);
      setSpriteState("eating", 1600);
      say("Ням-ням! Спасибо за вкусняшку", "eating", "Вкусно!");
    } else if (a === "play") {
      if (state.energy < 15) {
        say("Я устал. Давай сначала посплю", "", "Хочу спать...");
        return;
      }
      state.energy = clamp(state.energy - 12);
      state.mood = clamp(state.mood + 18);
      state.hunger = clamp(state.hunger - 5);
      gainXP(12);
      setSpriteState("happy", 1500);
      say("Ура! Как весело играть!", "happy", "Ура!");
    } else if (a === "sleep") {
      state.energy = clamp(state.energy + 28);
      state.mood = clamp(state.mood + 4);
      gainXP(5);
      setSpriteState("sleep", 3200);
      say(`Тсс… ${state.name} сладко спит…`, "sleeping", "Zzz...");
    } else if (a === "wash") {
      state.clean = clamp(state.clean + 25);
      state.mood = clamp(state.mood - 2);
      gainXP(6);
      setSpriteState("happy", 1400);
      say("Теперь я чистенький!", "happy", "Блеск!");
    }

    render();
  });
});

$("rename").addEventListener("click", () => {
  const next = prompt("Как зовут твоего котика?", state.name);
  if (next && next.trim()) {
    state.name = next.trim().slice(0, 18);
    render();
    setSpriteState("happy", 1200);
    say(`Привет, я ${state.name}!`, "happy", `Я ${state.name}!`);
  }
});

/* Периодическое моргание, когда питомец не спит и не занят действием */
setInterval(() => {
  if (activeSpriteState === "idle") {
    window.Sprites?.drawCat($("catCanvas"), "blink");
    setTimeout(() => {
      if (activeSpriteState === "idle") {
        window.Sprites?.drawCat($("catCanvas"), "idle");
      }
    }, 180);
  }
}, 4500);

if (window.Telegram?.WebApp) {
  Telegram.WebApp.ready();
  Telegram.WebApp.expand();
}

drawSceneSprites();
render();

setInterval(() => {
  state.hunger = clamp(state.hunger - 1);
  state.clean = clamp(state.clean - 0.5);
  render();
}, 60000);
