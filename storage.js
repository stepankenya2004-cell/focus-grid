"use strict";

const settingsKey =
  "focus-grid:settings:" + new URL("./", location.href).pathname;
const defaultSettings = {
  theme: "classic",
  dark: null,
  sound: false,
  mark: true,
};
const emptyProgress = () => ({ history: [], xp: 0, claims: {} });

function cleanSettings(input = {}) {
  const settings = { ...defaultSettings };
  if (typeof input.dark === "boolean") settings.dark = input.dark;
  for (const key of ["sound", "mark"]) {
    if (typeof input[key] === "boolean") settings[key] = input[key];
  }
  if (
    ["classic", "emerald", "sunset", "amethyst", "ocean", "graphite"].includes(
      input.theme,
    )
  ) {
    settings.theme = input.theme;
  }
  return settings;
}

function loadSettings() {
  try {
    return cleanSettings(JSON.parse(localStorage.getItem(settingsKey)) || {});
  } catch {
    return { ...defaultSettings };
  }
}

function saveSettings(settings) {
  localStorage.setItem(settingsKey, JSON.stringify(cleanSettings(settings)));
}

let database;
function openProgress() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(
      settingsKey.replace(":settings:", ":progress:"),
      1,
    );
    request.onupgradeneeded = () => request.result.createObjectStore("profile");
    request.onerror = () => reject(request.error);
    request.onblocked = () =>
      reject(new Error("База открыта в другой вкладке"));
    request.onsuccess = () => {
      database = request.result;
      database.onversionchange = () => database.close();
      resolve();
    };
  });
}

// Read and modify inside one transaction so simultaneous windows cannot lose a run or pay a reward twice.
function transactProgress(modify) {
  return new Promise((resolve, reject) => {
    const tx = database.transaction(
      "profile",
      modify ? "readwrite" : "readonly",
    );
    const store = tx.objectStore("profile");
    const request = store.get("progress");
    let progress;
    let failure;
    request.onsuccess = () => {
      try {
        progress = request.result || emptyProgress();
        if (modify) {
          progress = modify(progress);
          store.put(progress, "progress");
        }
      } catch (error) {
        failure = error;
        tx.abort();
      }
    };
    tx.oncomplete = () => resolve(progress);
    tx.onabort = () => reject(failure || tx.error);
  });
}

function parseBackup(raw) {
  const file = JSON.parse(raw);
  if (
    !file ||
    typeof file !== "object" ||
    file.demo === true ||
    ("version" in file && (file.version !== 1 || file.format !== "focus-grid"))
  ) {
    throw new Error("Неизвестный формат или демонстрационные данные.");
  }
  const input = file.version === 1 ? file.progress : file;
  const integer = (n) => Number.isSafeInteger(n) && n >= 0;
  const positive = (n) => typeof n === "number" && Number.isFinite(n) && n >= 0;
  const validDay = (date) => {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      return false;
    const value = new Date(date + "T12:00:00Z");
    return Number.isFinite(+value) && value.toISOString().slice(0, 10) === date;
  };
  if (
    !input ||
    !Array.isArray(input.history) ||
    !integer(input.xp) ||
    !input.claims ||
    typeof input.claims !== "object" ||
    Array.isArray(input.claims)
  ) {
    throw new Error("В файле отсутствуют история, награды или XP.");
  }
  const claims = {};
  for (const [key, value] of Object.entries(input.claims)) {
    const [date, id, ...extra] = key.split(":");
    if (
      !validDay(date) ||
      !["accuracy", "record", "volume"].includes(id) ||
      extra.length ||
      value !== true
    ) {
      throw new Error("Некорректная награда в файле.");
    }
    claims[key] = true;
  }
  function parseEntry(row, index) {
    const invalid = () =>
      new Error("Некорректная запись истории №" + (index + 1) + ".");
    if (
      !row ||
      !validDay(row.date) ||
      !integer(row.n) ||
      row.n < 3 ||
      row.n > 14 ||
      !modes.some((mode) => mode[0] === row.mode) ||
      (row.mode === "marathon" && row.n > 12) ||
      !positive(row.ms) ||
      !integer(row.errors) ||
      !integer(row.count) ||
      !integer(row.xp) ||
      typeof row.complete !== "boolean"
    )
      throw invalid();

    const { date, n, mode, ms, errors, count, xp, complete } = row;
    const entry = {
      date,
      n,
      mode,
      ms,
      errors,
      count,
      xp,
      complete,
      record: row.record === true,
    };
    const heatN = row.heatN ?? n;
    const length = heatN * heatN;
    const permutation = (list) =>
      Array.isArray(list) &&
      list.length === length &&
      new Set(list).size === length &&
      list.every((v) => integer(v) && v >= 1 && v <= length);
    if (
      row.cells != null ||
      row.order != null ||
      row.splits != null ||
      row.heatN != null
    ) {
      if (
        !integer(heatN) ||
        heatN < n ||
        heatN > 14 ||
        (mode !== "marathon" && heatN !== n) ||
        (mode === "marathon" && heatN > n + 2) ||
        !permutation(row.cells) ||
        (row.order != null && !permutation(row.order)) ||
        !Array.isArray(row.splits) ||
        row.splits.length > length ||
        !row.splits.every(positive)
      )
        throw invalid();
      Object.assign(entry, {
        heatN,
        cells: row.cells,
        order: row.order ?? seq(length),
        splits: row.splits,
      });
    }
    return entry;
  }
  const history = input.history
    .map(parseEntry)
    .sort((a, b) => b.date.localeCompare(a.date));
  return {
    progress: { history, xp: input.xp, claims },
    settings: cleanSettings((file.settings ?? file) || {}),
  };
}
