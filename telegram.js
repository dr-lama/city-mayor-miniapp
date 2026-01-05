export const tg =
  window.Telegram &&
  window.Telegram.WebApp
    ? window.Telegram.WebApp
    : null;

export function initTelegram() {
  if (!tg) return;

  tg.ready();
  tg.expand();

  tg.disableClosingConfirmation();
}

export function showMainButton(text, onClick) {
  if (!tg) return;
  tg.MainButton.setText(text);
  tg.MainButton.show();
  tg.MainButton.offClick();
  tg.MainButton.onClick(onClick);
}

export function hideMainButton() {
  if (!tg) return;
  tg.MainButton.hide();
  tg.MainButton.offClick();
}

export function enableBackButton(onClick) {
  if (!tg) return;
  tg.BackButton.show();
  tg.BackButton.offClick();
  tg.BackButton.onClick(onClick);
}

export function disableBackButton() {
  if (!tg) return;
  tg.BackButton.hide();
}
