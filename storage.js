import { tg } from "./telegram.js";

export function loadStats(cb) {
  if (!tg) {
    cb({ games: 0, wins: 0 });
    return;
  }

  tg.CloudStorage.getItem("stats", (err, value) => {
    if (value) cb(JSON.parse(value));
    else cb({ games: 0, wins: 0 });
  });
}

export function saveStats(stats) {
  if (!tg) return;
  tg.CloudStorage.setItem("stats", JSON.stringify(stats));
}
