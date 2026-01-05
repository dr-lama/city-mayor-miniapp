/* ================== НАСТРОЙКИ ================== */

let LANG = "ru";
const TOTAL_DAYS = 7;

/* ================== TELEGRAM ================== */

const tg =
  window.Telegram &&
  window.Telegram.WebApp &&
  window.Telegram.WebApp.initData
    ? window.Telegram.WebApp
    : null;

if (tg) {
  tg.ready();
  tg.expand();
}

/* ================== ТЕКСТЫ ================== */

const TEXT = {
  ru: {
    playAgain: "Сыграть ещё",
    share: "Поделиться",
    win: "Вы выжили!",
    lose: "Город рухнул",
    loseText: "Жители больше вам не доверяют",
    stats: (g, w) => `Игр: ${g} | Побед: ${w}`,
    titles: {
      happiness: "Популист мэр",
      economy: "Технократ",
      safety: "Жёсткий управленец",
      ecology: "Зелёный лидер",
      default: "Компромиссный политик"
    }
  }
};

/* ================== СОСТОЯНИЕ ================== */

let city;
let day;
let gameOver = false;

/* ================== СТАТИСТИКА ================== */

function getStats() {
  return JSON.parse(localStorage.getItem("stats")) || { games: 0, wins: 0 };
}

function saveStats(win) {
  const stats = getStats();
  stats.games++;
  if (win) stats.wins++;
  localStorage.setItem("stats", JSON.stringify(stats));
}

/* ================== СОБЫТИЯ ================== */

const events = [
  {
    text_ru: "Городской бюджет трещит по швам",
    options: [
      { text_ru: "Повысить налоги", effect: { economy: 6, happiness: -6 } },
      { text_ru: "Сократить расходы", effect: { economy: 4, happiness: -4 } },
      { text_ru: "Занять денег", effect: { economy: 2 } }
    ]
  },
  {
    text_ru: "Рост преступности",
    options: [
      { text_ru: "Усилить полицию", effect: { safety: 6, economy: -4 } },
      { text_ru: "Социальные программы", effect: { happiness: 4, economy: -3 } },
      { text_ru: "Игнорировать", effect: { safety: -4 } }
    ]
  },
  {
    text_ru: "Экологический скандал",
    options: [
      { text_ru: "Закрыть завод", effect: { ecology: 6, economy: -6 } },
      { text_ru: "Штраф", effect: { economy: 4 } },
      { text_ru: "Замять", effect: { ecology: -4 } }
    ]
  }
];

/* ================== START ================== */

function startGame() {
  gameOver = false;

  city = {
    happiness: 50,
    economy: 50,
    safety: 50,
    ecology: 50
  };

  day = 1;

  document.getElementById("total-days").innerText = TOTAL_DAYS;
  document.getElementById("end-screen").classList.add("hidden");

  nextEvent();
  updateUI();
}

/* ================== UI ================== */

function updateUI() {
  for (let key in city) {
    city[key] = Math.max(0, Math.min(100, city[key]));
    document.getElementById(key).innerText = city[key];
  }
  document.getElementById("day").innerText = day;
}

function nextEvent() {
  const event = events[Math.floor(Math.random() * events.length)];
  document.getElementById("event-text").innerText = event.text_ru;

  const options = document.getElementById("options");
  options.innerHTML = "";

  event.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt.text_ru;
    btn.onclick = () => applyOption(opt.effect);
    options.appendChild(btn);
  });
}

/* ================== LOGIC ================== */

function applyOption(effect) {
  if (gameOver) return;

  for (let key in effect) {
    city[key] += effect[key];
  }

  if (Object.values(city).some(v => v <= 0)) {
    endGame(false);
    return;
  }

  day++;

  if (day > TOTAL_DAYS) {
    endGame(true);
  } else {
    nextEvent();
    updateUI();
  }
}

/* ================== END ================== */

function endGame(win) {
  gameOver = true;
  saveStats(win);

  const stats = getStats();

  document.getElementById("end-screen").classList.remove("hidden");
  document.getElementById("end-title").innerText = win ? TEXT.ru.win : TEXT.ru.lose;
  document.getElementById("end-text").innerText = win ? getTitle() : TEXT.ru.loseText;
  document.getElementById("stats-text").innerText = TEXT.ru.stats(stats.games, stats.wins);
}

/* ================== UTILS ================== */

function getTitle() {
  const t = TEXT.ru.titles;
  if (city.happiness > 70) return t.happiness;
  if (city.economy > 70) return t.economy;
  if (city.safety > 70) return t.safety;
  if (city.ecology > 70) return t.ecology;
  return t.default;
}

/* ================== INIT ================== */

startGame();
