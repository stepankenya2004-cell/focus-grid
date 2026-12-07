"use strict";

const $ = (id) => document.getElementById(id);
const paths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  chart: '<path d="M3 3v18h18M7 15l4-4 4 2 6-7"/>',
  trophy:
    '<path d="M8 3h8v8a4 4 0 0 1-8 0zM8 5H3v3a5 5 0 0 0 5 5M16 5h5v3a5 5 0 0 1-5 5M12 15v5M7 21h10"/>',
  palette:
    '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="8" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="17" cy="12" r="1"/><circle cx="7" cy="15" r="1"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  flame:
    '<path d="M12 22c-5 0-8-4-7-8 0-4 4-6 5-12 5 4 8 8 8 12 3 4-1 8-6 8z"/>',
  zap: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  flag: '<path d="M5 22V3h14l-3 5 3 5H5"/>',
  shield:
    '<path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/>',
  gem: '<path d="m3 8 4-5h10l4 5-9 13zM3 8h18M7 3l5 18 5-18"/>',
  crown: '<path d="m3 6 5 5 4-7 4 7 5-5-2 13H5z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  moon: '<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  repeat: '<path d="M3 8h16l-4-4m6 12H5l4 4M19 8v4M5 16v-4"/>',
  brain:
    '<path d="M12 4v16M12 5C7 0 2 6 5 10c-5 5 1 12 7 9 6 3 12-4 7-9 3-4-2-10-7-5z"/>',
  shuffle:
    '<path d="M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 3-1 4-3m4-6c1-2 2-3 4-3h3m-4-4 4 4-4 4"/>',
  ghost:
    '<path d="M4 20V10a8 8 0 0 1 16 0v10l-4-3-4 3-4-3z"/><path d="M9 10h.01M15 10h.01"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
};
const ic = (k) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[k] || paths.grid}</svg>`;
const navs = [
  ["home", "Главная", "Твой ежедневный фокус"],
  ["train", "Тренировка", "Выбери режим и размер поля"],
  ["daily", "Испытания", "Маленькие цели на каждый день"],
  ["stats", "Статистика", "История, динамика и личные рекорды"],
  ["badges", "Достижения", "Коллекция твоих побед"],
  ["collection", "Коллекция", "Настрой оформление игрового поля"],
  ["settings", "Настройки", "Персонализация и локальные данные"],
];
const navIcons = {
  train: "grid",
  daily: "target",
  stats: "chart",
  badges: "trophy",
  collection: "palette",
};
const modes = [
  ["classic", "Классика", "Числа по возрастанию", "grid"],
  ["reverse", "Реверс", "Числа по убыванию", "repeat"],
  ["sprint", "Спринт", "Максимум за 30 секунд", "timer"],
  ["perfect", "Перфекционист", "Одна ошибка завершает игру", "target"],
  ["chaos", "Хаос", "Поле перемешивается после хода", "shuffle"],
  ["memory", "Память", "5 секунд на запоминание поля", "brain"],
  ["double", "Двойной фокус", "Чередуй минимум и максимум", "grid"],
  ["marathon", "Марафон", "Три поля с ростом сложности", "flame"],
  ["ghost", "Призрак", "Соревнование с личным рекордом", "ghost"],
];
const modeName = (k) => modes.find((m) => m[0] === k)?.[1] || k;
const day = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const ago = (i) => {
  let d = new Date();
  d.setDate(d.getDate() - i);
  return day(d);
};
const dateText = (s) =>
  new Date(s + "T12:00:00").toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "short",
  });
const fmt = (ms) => (ms / 1000).toFixed(2).replace(".", ",") + " с";
const pct = (x, y) => Math.min(100, Math.max(0, y ? (x / y) * 100 : 0));
const bar = (x, y) =>
  `<div class="progress"><i style="width:${pct(x, y)}%"></i></div>`;
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const seq = (n) => Array.from({ length: n }, (_, i) => i + 1);
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
let data = { ...emptyProgress(), ...loadSettings() };
const screenHistory = [];
let view = "home",
  chosen = "classic",
  size = 5,
  session = null;
let timer,
  feedback,
  toastTimer,
  pending = false;
function notify(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 4500);
}
const themes = [
  ["classic", "Классика", "#3478f6", "#e8f0ff", 1],
  ["emerald", "Изумруд", "#26966e", "#e1f4eb", 3],
  ["sunset", "Закат", "#e77b43", "#ffecdf", 5],
  ["amethyst", "Аметист", "#9164d9", "#eee7fb", 8],
  ["ocean", "Океан", "#168bab", "#def2f8", 12],
  ["graphite", "Графит", "#606a7b", "#eaedf1", 15],
];
function level() {
  return 1 + Math.floor(data.xp / 300);
}
function rank(l = level()) {
  return l < 4
    ? "Новичок"
    : l < 7
      ? "Наблюдатель"
      : l < 10
        ? "Тактик"
        : l < 15
          ? "Стратег"
          : l < 20
            ? "Эксперт"
            : l < 30
              ? "Мастер"
              : l < 50
                ? "Гроссмейстер"
                : "Легенда";
}
function applyTheme() {
  const dark = data.dark ?? systemTheme.matches;
  document.body.classList.toggle("dark", dark);
  let t = themes.find((x) => x[0] === data.theme) || themes[0];
  document.body.style.setProperty("--accent", t[2]);
  document.body.style.setProperty(
    "--tint",
    dark ? "color-mix(in srgb, " + t[2] + " 23%, #202229)" : t[3],
  );
  $("themeToggle").innerHTML = ic(dark ? "sun" : "moon");
  document.querySelector("meta[name=theme-color]").content = dark
    ? "#15171c"
    : "#f4f5f8";
}
const complete = () => data.history.filter((r) => r.complete);
const best = (n, m = "classic") =>
  complete()
    .filter((r) => r.n === n && r.mode === m)
    .sort((a, b) =>
      m === "sprint" ? b.count - a.count || a.ms - b.ms : a.ms - b.ms,
    )[0];
function streak() {
  let ds = new Set(complete().map((r) => r.date)),
    i = ds.has(day()) ? 0 : 1,
    c = 0;
  while (ds.has(ago(i++))) c++;
  return c;
}
function longest() {
  let ds = [...new Set(complete().map((r) => r.date))].sort(),
    max = 0,
    c = 0,
    last = null;
  for (let d of ds) {
    let t = new Date(d + "T12:00:00");
    c = last && Math.round((t - last) / 86400000) === 1 ? c + 1 : 1;
    max = Math.max(max, c);
    last = t;
  }
  return max;
}
function challenges() {
  const date = day();
  const completed = complete();
  const h = completed.filter((r) => r.date === date);
  const previous = completed.filter(
    (r) => r.date < date && r.mode === "classic",
  );
  const field = previous[0]?.n ?? 5;
  const baseline = previous.reduce(
    (min, r) => (r.n === field ? Math.min(min, r.ms) : min),
    Infinity,
  );
  const b = Number.isFinite(baseline) ? baseline : null;
  return [
    {
      id: "accuracy",
      name: "Безупречная точность",
      desc: `Пройди ${field} × ${field} в классике без ошибок`,
      ic: "target",
      color: "green",
      v: h.filter((r) => r.n === field && r.mode === "classic" && !r.errors)
        .length,
      max: 1,
      xp: 50,
      n: field,
      m: "classic",
    },
    {
      id: "record",
      name: b ? "Быстрее себя" : "Новый ориентир",
      desc: b
        ? `Пройди ${field} × ${field} быстрее ${fmt(b * 0.95)}`
        : `Установи первый результат ${field} × ${field}`,
      ic: "zap",
      color: "orange",
      v: h.filter(
        (r) =>
          r.n === field && r.mode === "classic" && (!b || r.ms <= b * 0.95),
      ).length,
      max: 1,
      xp: 100,
      n: field,
      m: "classic",
    },
    {
      id: "volume",
      name: "Марафон внимания",
      desc: "Заверши 5 тренировок сегодня",
      ic: "flame",
      color: "purple",
      v: h.length,
      max: 5,
      xp: 75,
      n: field,
      m: "classic",
    },
  ];
}
function achievements() {
  let h = complete(),
    clean = h.filter((r) => !r.errors),
    fast = h.filter((r) => r.n === 5 && r.mode === "classic" && r.ms <= 20000),
    maxSize = h.reduce(
      (max, r) => Math.max(max, r.mode === "marathon" ? r.n + 2 : r.n),
      0,
    ),
    unique = new Set(h.map((r) => r.mode)).size,
    rec = h.filter((r) => r.record).length;
  let a = [
    ["first", "Первый шаг", "Заверши первую тренировку", "flag", h.length, 1],
    ["ten", "Разминка", "10 тренировок", "grid", h.length, 10],
    ["fifty", "Полсотни", "50 тренировок", "shield", h.length, 50],
    ["hundred", "Железный фокус", "100 тренировок", "shield", h.length, 100],
    ["clean", "Без промаха", "Одна игра без ошибок", "target", clean.length, 1],
    ["sniper", "Снайпер", "10 игр без ошибок", "target", clean.length, 10],
    ["perfect", "Перфекционист", "50 игр без ошибок", "gem", clean.length, 50],
    [
      "lightning",
      "Молния",
      "Классика 5 × 5 за 20 секунд",
      "zap",
      fast.length,
      1,
    ],
    ["record", "Личный максимум", "Улучши 5 рекордов", "trophy", rec, 5],
    ["week", "Стабильность", "7 дней подряд", "flame", longest(), 7],
    ["month", "Привычка", "30 дней подряд", "flame", longest(), 30],
    ["big", "Мастер поля", "Заверши поле 10 × 10", "grid", maxSize, 10],
    ["huge", "Гроссмейстер", "Заверши поле 14 × 14", "crown", maxSize, 14],
    ["versatile", "Универсал", "Попробуй все 9 режимов", "brain", unique, 9],
    [
      "daily",
      "Целеустремлённость",
      "Выполни 10 испытаний",
      "flag",
      Object.keys(data.claims).length,
      10,
    ],
  ];
  a.push([
    "legend",
    "Легенда",
    "Открой все остальные достижения",
    "crown",
    a.filter((b) => b[4] >= b[5]).length,
    a.length,
  ]);
  return a;
}
function tile(icon, color = "") {
  return `<div class="tileicon ${color}">${ic(icon)}</div>`;
}
function challengeHTML(c, buttons = false) {
  let done = c.v >= c.max;
  return `<div class="challenge"><div class="row">${tile(c.ic, c.color)}<div class="grow"><h3>${c.name}</h3><p class="small muted">${c.desc}</p>${bar(c.v, c.max)}<div class="row between small" style="margin-top:5px"><span class="${done ? "done" : "muted"}">${done ? "Выполнено" : Math.min(c.v, c.max) + " / " + c.max}</span><span class="${done ? "done" : "muted"}">+${c.xp} XP</span></div></div>${done ? '<span class="done">' + ic("check") + "</span>" : buttons ? `<button class="btn smallbtn" onclick="launch('${c.m}',${c.n})">Начать</button>` : ""}</div></div>`;
}
function rankHTML() {
  let l = level();
  return `<div class="rank"><div class="leveltile">${l}</div><div class="grow"><div class="muted small">Уровень ${l}</div><h2>${rank(l)}</h2>${bar(data.xp % 300, 300)}<div class="row between small muted" style="margin-top:5px"><span>${data.xp % 300} / 300 XP</span><span>${300 - (data.xp % 300)} до уровня ${l + 1}</span></div></div></div>`;
}
function weekHTML() {
  return `<div class="week">${Array.from({ length: 7 }, (_, i) => {
    let d = ago(6 - i),
      yes = complete().some((r) => r.date === d);
    return `<div class="day"><span>${new Date(d + "T12:00:00").toLocaleDateString("ru-RU", { weekday: "short" })}</span><i>${yes ? "✓" : "·"}</i></div>`.replace(
      'class="day"',
      `class="day ${yes ? "active" : ""}"`,
    );
  }).join("")}</div>`;
}
function stat(title, value, sub, icon, color = "") {
  return `<div class="panel stat"><div class="row between"><span class="muted small">${title}</span>${tile(icon, color)}</div><div class="value num">${value}</div><div class="muted small">${sub}</div></div>`;
}
function section(t, body, extra = "") {
  return `<section class="section"><div class="sectionhead"><h2>${t}</h2>${extra}</div>${body}</section>`;
}
function chartHTML(rows) {
  let pts = rows.slice().reverse();
  if (!pts.length)
    return '<div class="empty">Заверши тренировку, чтобы появился график.</div>';
  const value = (r) => (r.mode === "sprint" ? r.count : r.ms / 1000);
  const sprint = pts[0].mode === "sprint";
  let W = 600,
    H = 170,
    L = 42,
    R = 16,
    T = 12,
    B = 26,
    max = Math.max(1, ...pts.map(value)) * 1.12,
    min = 0,
    x = (i) =>
      L + (W - L - R) * (pts.length === 1 ? 0.5 : i / (pts.length - 1)),
    y = (v) => T + (H - T - B) * (1 - v / max);
  let lines = [0, 0.25, 0.5, 0.75, 1]
    .map(
      (f) =>
        `<line x1="${L}" x2="${W - R}" y1="${y(max * f)}" y2="${y(max * f)}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${L - 8}" y="${y(max * f) + 4}" text-anchor="end" font-size="10" fill="var(--muted)">${Math.round(max * f)}</text>`,
    )
    .join("");
  let poly = pts.map((r, i) => `${x(i)},${y(value(r))}`).join(" ");
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${sprint ? "Найденные числа" : "Время прохождения в секундах"}">${lines}<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" points="${poly}"/>${pts.map((r, i) => `<circle cx="${x(i)}" cy="${y(value(r))}" r="4" fill="var(--surface)" stroke="var(--accent)" stroke-width="2"><title>${dateText(r.date)}: ${sprint ? r.count + " чисел" : fmt(r.ms)}</title></circle>${i === 0 || i === pts.length - 1 || pts.length <= 7 ? `<text x="${x(i)}" y="${H - 4}" text-anchor="middle" font-size="10" fill="var(--muted)">${dateText(r.date)}</text>` : ""}`).join("")}</svg></div>`;
}
function home() {
  let h = complete(),
    b = best(5),
    cs = challenges(),
    a = achievements();
  return `<div class="panel hero"><div class="grow"><div class="eyebrow">ТВОЯ ЕЖЕДНЕВНАЯ ПРАКТИКА</div><h2>Время сосредоточиться.</h2><p class="muted">Несколько минут для себя. Тренируй визуальный поиск, побивай свои рекорды и открывай новые достижения.</p><button class="btn primary" onclick="go('train')">К тренировке ${ic("arrow")}</button></div><div class="decor">${[7, 3, 8, 2, 1, 6, 9, 4, 5].map((n) => `<i>${n}</i>`).join("")}</div></div><div class="grid3 section">${stat("Лучший результат", b ? fmt(b.ms) : "Нет", "Классика · 5 × 5", "timer")}${stat("Серия", streak() + " дн.", "Лучшая: " + longest() + " дн.", "flame", "orange")}${stat("Достижения", a.filter((b) => b[4] >= b[5]).length + " / " + a.length, "Открытые награды", "trophy", "purple")}</div><div class="grid2 section"><div class="panel"><div class="sectionhead"><h2>Испытания дня</h2><span class="muted small">${cs.filter((c) => c.v >= c.max).length} из ${cs.length}</span></div>${cs.map((c) => challengeHTML(c)).join("")}<button class="btn ghost smallbtn" style="margin-top:10px" onclick="go('daily')">Все испытания ${ic("arrow")}</button></div><div class="stack"><div class="panel"><div class="sectionhead"><h2>Твой уровень</h2><span class="muted small">${data.xp} XP всего</span></div>${rankHTML()}</div><div class="panel"><div class="row between"><h2>Регулярность</h2><span style="color:var(--orange)">${ic("flame")} ${streak()} дн.</span></div>${weekHTML()}<p class="muted small">Каждая завершённая тренировка считается.</p></div></div></div>${section("Динамика результатов", `<div class="panel"><div class="row between"><span class="muted small">Классика · 5 × 5 · секунды</span><button class="btn ghost smallbtn" onclick="go('stats')">Подробнее ${ic("arrow")}</button></div>${chartHTML(h.filter((r) => r.n === 5 && r.mode === "classic").slice(0, 12))}</div>`)}`;
}
function dailyView() {
  let cs = challenges();
  return `<div class="panel hero"><div><div class="eyebrow">ЕЖЕДНЕВНЫЕ ЦЕЛИ</div><h2>${cs.filter((c) => c.v >= c.max).length} из 3 выполнено</h2><p class="muted">Испытания обновляются по локальной дате. Награды начисляются автоматически.</p>${bar(cs.filter((c) => c.v >= c.max).length, 3)}</div></div>${section("Сегодня", `<div class="panel">${cs.map((c) => challengeHTML(c, true)).join("")}</div>`)}${section("Регулярность", `<div class="grid2"><div class="panel"><div class="big">${streak()} дней</div><p class="muted">Текущая серия</p>${weekHTML()}</div><div class="panel"><div class="big">${longest()} дней</div><p class="muted">Лучшая серия</p><p style="margin-top:15px">Следующая цель: ${longest() < 7 ? "7" : longest() < 30 ? "30" : "60"} дней подряд.</p></div></div>`)}`;
}
function trainView() {
  return `<div class="panel"><div class="sectionhead"><h2>Режим тренировки</h2><span class="muted small">9 способов играть</span></div><div class="grid3">${modes.map((m) => `<button class="modecard ${chosen === m[0] ? "selected" : ""}" aria-pressed="${chosen === m[0]}" onclick="choose('${m[0]}')">${ic(m[3])}<h3>${m[1]}</h3><p>${m[2]}</p></button>`).join("")}</div><div class="controls" style="margin:20px 0 0"><label>Размер поля <select id="sizeSelect">${Array.from(
    { length: 12 },
    (_, i) => i + 3,
  )
    .map(
      (n) =>
        `<option value="${n}" ${size === n ? "selected" : ""} ${chosen === "marathon" && n > 12 ? "disabled" : ""}>${n} × ${n}</option>`,
    )
    .join(
      "",
    )}</select></label><button class="btn primary" id="startTraining">Начать</button><span class="muted small">${chosen === "marathon" ? "Три раунда, до 14 × 14" : chosen === "ghost" ? "Нужен рекорд классики такого размера" : "Время начинается при запуске"}</span></div></div>`;
}
function choose(m) {
  chosen = m;
  if (m === "marathon" && size > 12) size = 12;
  render();
}
function launch(m, n) {
  if (pending || session) return;
  go("train");
  start({ mode: m, n, rememberScreen: false });
}
function heatHTML(r) {
  if (!r?.cells || !r.splits?.length)
    return '<div class="empty">Тепловая карта недоступна для этой попытки.</div>';
  let hn = r.heatN || r.n,
    order = r.order || seq(hn * hn),
    mx = Math.max(...r.splits, 1),
    colors = ["#c8ead6", "#e3efbb", "#f9e3ac", "#f5c69d", "#efa9a1"];
  return `<div class="heat" style="grid-template-columns:repeat(${hn},minmax(0,1fr))">${r.cells
    .map((v) => {
      let t = r.splits[order.indexOf(v)];
      return `<div style="background:${t == null ? "#e6e7ea" : colors[Math.min(4, Math.floor((t / mx) * 5))]};font-size:${hn > 8 ? 8 : 12}px">${v}${hn < 9 ? `<small>${t == null ? "·" : fmt(t)}</small>` : ""}</div>`;
    })
    .join(
      "",
    )}</div><div class="legend">Быстро ${colors.map((c) => `<i style="background:${c}"></i>`).join("")} Медленно</div>${r.mode === "chaos" ? '<p class="muted small">Показана начальная раскладка. Время указано для каждого числа.</p>' : ""}`;
}
function resultView() {
  let f = feedback,
    r = f.entry,
    acc =
      r.count + r.errors
        ? Math.round((100 * r.count) / (r.count + r.errors))
        : 0;
  return `<div class="panel hero"><div><div class="eyebrow">${r.complete ? "ТРЕНИРОВКА ЗАВЕРШЕНА" : "ПОПЫТКА ЗАВЕРШЕНА"}</div><h2>${r.record ? "Новый личный рекорд!" : r.complete ? "Отличная работа." : "Попробуй ещё раз."}</h2><p class="muted">${modeName(r.mode)} · ${r.n} × ${r.n} · +${r.xp + f.extra} XP${f.extra ? " (включая испытания)" : ""}</p>${f.ghostDelta == null ? "" : `<p class="muted">${f.ghostDelta === 0 ? "Вровень с рекордом" : fmt(Math.abs(f.ghostDelta)) + (f.ghostDelta < 0 ? " быстрее рекорда" : " медленнее рекорда")}</p>`}
    ${f.newLevel ? `<p class="muted">Уровень ${level()} · ${rank()}</p>` : ""}<div class="row"><button class="btn primary" onclick="repeatTraining()">Повторить</button><button class="btn" onclick="go('stats')">Статистика</button></div></div></div><div class="grid3 section">${stat("Время", fmt(r.ms), "Результат попытки", "timer")}${stat("Точность", acc + "%", r.errors + " ошибок", "target", "green")}${stat("Найдено", r.count, "Правильных нажатий", "grid")}</div>${f.unlocked.length ? section("Новые достижения", `<div class="panel">${f.unlocked.map((a) => `<p class="row" style="padding:8px">${tile(a[3], "orange")} <b>${a[1]}</b><span class="muted small">${a[2]}</span></p>`).join("")}</div>`) : ""}${section("Тепловая карта последнего поля", `<div class="panel">${heatHTML(r)}</div>`)}`;
}
let statN = 5,
  statMode = "classic";
function historyTable(rows) {
  return rows.length
    ? `<div class="tablewrap"><table><thead><tr><th>Дата</th><th>Режим</th><th>Поле</th><th>Время</th><th>Точность</th><th>XP</th></tr></thead><tbody>${rows
        .slice(historyPage * 50, (historyPage + 1) * 50)
        .map(
          (r) =>
            `<tr><td>${dateText(r.date)}</td><td>${modeName(r.mode)}${r.complete ? "" : " (не завершено)"}</td><td>${r.n} × ${r.n}</td><td class="num">${fmt(r.ms)}</td><td>${r.count + r.errors ? Math.round((r.count / (r.count + r.errors)) * 100) : 0}%</td><td>+${r.xp}</td></tr>`,
        )
        .join("")}</tbody></table></div>`
    : '<div class="empty">Пока нет тренировок.</div>';
}
function statsView() {
  let h = complete(),
    rows = h.filter((r) => r.n === statN && r.mode === statMode),
    b = best(statN, statMode),
    acc = h.length
      ? Math.round(
          (h.reduce((a, r) => a + r.count / (r.count + r.errors || 1), 0) /
            h.length) *
            100,
        )
      : 0,
    records = [];
  for (let n = 3; n <= 14; n++)
    for (let m of modes) {
      let r = best(n, m[0]);
      if (r) records.push(r);
    }
  return `<div class="grid3">${stat("Завершено", h.length, "Всего тренировок", "grid")}${stat("Средняя точность", h.length ? acc + "%" : "Нет", "По завершённым играм", "target", "green")}${stat("Всего опыта", data.xp + " XP", "Уровень " + level(), "zap", "orange")}</div>${section(
    "Динамика",
    `<div class="panel"><div class="controls"><label>Поле <select onchange="statN=+this.value;render()">${Array.from(
      { length: 12 },
      (_, i) => i + 3,
    )
      .map((n) => `<option ${statN === n ? "selected" : ""}>${n}</option>`)
      .join(
        "",
      )}</select></label><label>Режим <select onchange="statMode=this.value;render()">${modes.map((m) => `<option value="${m[0]}" ${statMode === m[0] ? "selected" : ""}>${m[1]}</option>`).join("")}</select></label><span class="muted small">Рекорд: ${b ? (statMode === "sprint" ? b.count + " чисел" : fmt(b.ms)) : "нет"}</span></div>${chartHTML(rows.slice(0, 15))}</div>`,
  )}${section("Последняя тепловая карта", `<div class="panel">${heatHTML(data.history.find((r) => r.splits?.length))}</div>`)}${section("Личные рекорды", `<div class="panel">${records.length ? `<div class="tablewrap"><table><thead><tr><th>Режим</th><th>Поле</th><th>Результат</th><th>Дата</th></tr></thead><tbody>${records.map((r) => `<tr><td>${modeName(r.mode)}</td><td>${r.n} × ${r.n}</td><td>${r.mode === "sprint" ? r.count + " чисел" : fmt(r.ms)}</td><td>${dateText(r.date)}</td></tr>`).join("")}</tbody></table></div>` : '<div class="empty">Рекорды появятся после первой тренировки.</div>'}</div>`)}${section("История тренировок", `<div class="panel">${historyTable(data.history) + historyControls()}</div>`)}`;
}
function badgesView() {
  let a = achievements(),
    done = a.filter((b) => b[4] >= b[5]).length,
    colors = [
      ["#e3efff", "#3478f6"],
      ["#e1f4eb", "#26966e"],
      ["#fff0d6", "#d78a27"],
      ["#eee7fc", "#8a61d2"],
    ];
  return `<div class="panel"><div class="row between"><div><h2>Твои достижения</h2><p class="muted small">${done} из ${a.length} открыто</p></div><div class="big">${Math.round((done / a.length) * 100)}%</div></div>${bar(done, a.length)}</div>${section(
    "Коллекция наград",
    `<div class="grid4">${a
      .map((b, i) => {
        let u = b[4] >= b[5],
          c = colors[i % 4];
        return `<div class="panel badgecard ${u ? "unlocked" : "locked"}" style="--badge-bg:${c[0]};--badge-color:${c[1]}"><div class="medal">${ic(b[3])}</div><h3>${b[1]}</h3><p class="muted small">${b[2]}</p>${bar(b[4], b[5])}<span class="small ${u ? "done" : "muted"}">${u ? "Открыто" : Math.min(b[4], b[5]) + " / " + b[5]}</span></div>`;
      })
      .join("")}</div>`,
  )}`;
}
function collectionView() {
  return `<div class="panel"><h2>Твой стиль</h2><p class="muted" style="margin-top:6px">Новые палитры открываются с ростом уровня. Оформление не меняет правила игры.</p></div>${section(
    "Цветовые палитры",
    `<div class="grid3">${themes
      .map((t) => {
        let open = level() >= t[4],
          selected = data.theme === t[0];
        return `<div class="panel themeitem"><div class="themepreview" style="--theme-color:${t[2]};--theme-bg:${t[3]}">${[4, 8, 2, 7, 5, 1, 6, 3, 9].map((n) => `<i>${n}</i>`).join("")}</div><h3>${t[1]}</h3><p class="muted small">${open ? "Разблокировано" : "Уровень " + t[4]}</p><button class="btn ${selected ? "primary" : ""}" ${!open || selected ? "disabled" : ""} onclick="setPalette('${t[0]}')">${selected ? "Выбрано" : open ? "Применить" : "Закрыто"}</button></div>`;
      })
      .join("")}</div>`,
  )}`;
}
function setPalette(t) {
  if (level() < (themes.find((x) => x[0] === t)?.[4] || 1)) return;
  setOption("theme", t);
}
function playTone(ok) {
  if (!data.sound) return;
  try {
    let A = window.AudioContext || window.webkitAudioContext,
      a = playTone.ctx || (playTone.ctx = new A());
    a.resume().catch(() => {});
    let o = a.createOscillator(),
      g = a.createGain();
    o.connect(g);
    g.connect(a.destination);
    o.frequency.value = ok ? 660 : 180;
    g.gain.setValueAtTime(0.035, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.09);
    o.start();
    o.stop(a.currentTime + 0.1);
  } catch {}
}

function makeRound(n, mode, start) {
  const values = seq(n * n);
  const order = mode === "reverse" ? [...values].reverse() : [...values];
  if (mode === "double") {
    for (let i = 0; i < order.length; i++) {
      order[i] =
        i % 2 ? order.length - Math.floor(i / 2) : Math.floor(i / 2) + 1;
    }
  }
  const cells = shuffle(values);
  return {
    n,
    cells,
    original: [...cells],
    order,
    index: 0,
    splits: [],
    last: start,
  };
}

function start({ mode = chosen, n = size, rememberScreen = true } = {}) {
  if (session || pending) return;
  if (mode === "marathon") n = Math.min(n, 12);
  const base = best(n);
  if (mode === "ghost" && !base) {
    notify("Сначала пройди классику на этом размере поля.");
    return;
  }
  if (rememberScreen) rememberCurrentScreen();
  const preview = mode === "memory";
  const now = performance.now() + (preview ? 5000 : 0);
  session = {
    mode,
    n,
    r: makeRound(n, mode, now),
    round: 1,
    start: now,
    errors: 0,
    count: 0,
    preview,
    base,
  };
  if (base) {
    const intervals =
      base.splits?.length === n * n
        ? base.splits
        : Array(n * n).fill(base.ms / (n * n));
    let total = 0;
    session.ghostTimes = intervals.map((ms) => (total += ms));
  }
  clearTimeout(toastTimer);
  $("toast").classList.remove("show");
  feedback = null;
  render();
  window.scrollTo(0, 0);
  timer = setInterval(tick, 50);
  tick();
}

function repeatTraining() {
  const { mode, n } = feedback.entry;
  start({ mode, n, rememberScreen: false });
}

function gameView() {
  const s = session;
  const n = s.r.n;
  return `<div class="game panel">
    <div class="row between">
      <div><h2>${modeName(s.mode)} · ${n} × ${n}</h2><p id="gameHelp" class="muted small"></p></div>
      <button class="btn smallbtn" onclick="goBack()">Назад</button>
    </div>
    <div class="game-metrics">
      <div><span class="muted small">${s.mode === "sprint" ? "Осталось" : "Время"}</span><b id="clock" class="num">0</b></div>
      <div><span class="muted small">Следующее</span><b id="nextNumber" class="num"></b></div>
      <div><span class="muted small">Найдено</span><b id="moves" class="num"></b></div>
      <div><span class="muted small">Ошибки</span><b id="errors" class="num"></b></div>
    </div>
    <div class="board" id="board" style="--cells:${n};grid-template-columns:repeat(${n},minmax(0,1fr))"
         aria-label="Игровое поле ${n} на ${n}">
      ${s.r.cells.map((_, i) => `<button class="cell" onclick="hit(${i},this)"></button>`).join("")}
    </div>
    ${
      s.mode === "ghost"
        ? `<div class="ghost-race">
      <div class="row between small"><span>Личный рекорд · ${fmt(s.base.ms)}</span><b id="ghostCount"></b></div>
      ${bar(0, n * n)}<p class="muted small" id="ghostStatus"></p>
    </div>`
        : ""
    }
  </div>`;
}

function syncBoard() {
  const s = session;
  const r = s.r;
  const found = new Set(r.order.slice(0, r.index));
  const memory = s.mode === "memory" && !s.preview;
  $("gameHelp").textContent = s.preview
    ? "Запомни расположение чисел."
    : memory
      ? "Найди числа по памяти."
      : s.mode === "marathon"
        ? "Раунд " + s.round + " из 3"
        : modes.find((m) => m[0] === s.mode)[2];
  $("nextNumber").textContent = s.preview ? "—" : (r.order[r.index] ?? "✓");
  $("moves").textContent =
    s.mode === "sprint" ? s.count : r.index + " / " + r.order.length;
  $("errors").textContent = s.errors;
  Array.from($("board").children).forEach((cell, index) => {
    const value = r.cells[index];
    const done = found.has(value);
    const concealed = (memory && !done) || (done && !data.mark);
    cell.disabled = s.preview || done;
    cell.classList.toggle("found", done);
    cell.classList.toggle("unmarked", done && !data.mark);
    cell.textContent = concealed ? "" : value;
    cell.setAttribute(
      "aria-label",
      concealed
        ? "Строка " +
            (Math.floor(index / r.n) + 1) +
            ", столбец " +
            ((index % r.n) + 1)
        : String(value),
    );
  });
}

function tick(now = performance.now()) {
  const s = session;
  if (!s) return;
  const ms = Math.max(0, now - s.start);
  if (s.mode === "sprint" && ms >= 30000) {
    void finish(s.count > 0, 30000);
    return;
  }
  if (s.preview && now >= s.start) {
    s.preview = false;
    syncBoard();
  }
  $("clock").textContent = fmt(
    s.preview ? s.start - now : s.mode === "sprint" ? 30000 - ms : ms,
  );
  if (s.mode === "ghost") {
    const completed = s.ghostTimes.findIndex((time) => time > ms);
    const moves = completed < 0 ? s.ghostTimes.length : completed;
    $("ghostCount").textContent = moves + " / " + s.r.order.length;
    document.querySelector(".ghost-race .progress i").style.width =
      pct(moves, s.r.order.length) + "%";
    $("ghostStatus").textContent =
      s.r.index > moves
        ? "Ты опережаешь рекорд"
        : s.r.index < moves
          ? "Рекорд пока впереди"
          : "Идёте вровень";
  }
}

function hit(index, cell) {
  const now = performance.now();
  tick(now);
  const s = session;
  if (!s || s.preview) return;

  const r = s.r;
  const value = r.cells[index];
  if (r.order.indexOf(value) < r.index) return;
  if (value !== r.order[r.index]) {
    playTone(false);
    s.errors++;
    $("errors").textContent = s.errors;
    if (s.mode === "perfect") {
      void finish(false, now - s.start);
      return;
    }
    cell.classList.add("bad");
    setTimeout(() => cell.classList.remove("bad"), 240);
    return;
  }

  playTone(true);
  r.splits.push(Math.max(0, now - r.last));
  r.last = now;
  r.index++;
  s.count++;
  if (r.index === r.order.length) {
    s.lastRound = r;
    if (s.mode === "marathon" && s.round < 3) {
      s.round++;
      s.r = makeRound(s.n + s.round - 1, s.mode, performance.now());
      render();
    } else if (s.mode === "sprint") {
      s.r = makeRound(s.n, s.mode, performance.now());
      syncBoard();
    } else {
      void finish(true, now - s.start);
    }
    return;
  }
  if (s.mode === "chaos") {
    const found = new Set(r.order.slice(0, r.index));
    const remaining = shuffle(r.cells.filter((number) => !found.has(number)));
    r.cells = r.cells.map((number) =>
      found.has(number) ? number : remaining.pop(),
    );
  }
  syncBoard();
}

async function finish(success, ms) {
  const s = session;
  clearInterval(timer);
  session = null;
  const r = s.r.splits.length || !s.lastRound ? s.r : s.lastRound;
  const entry = {
    date: day(),
    n: s.n,
    mode: s.mode,
    ms,
    errors: s.errors,
    count: s.count,
    complete: success,
    cells: r.original,
    heatN: r.n,
    order: r.order,
    splits: r.splits,
    record: false,
    xp: 0,
  };
  const saved = await changeProgress((progress) => {
    const settings = cleanSettings(data);
    data = { ...progress, ...settings };
    try {
      const previous = best(s.n, s.mode);
      const target = s.mode === "ghost" ? s.base : previous;
      const beat = (result) =>
        s.mode === "sprint" ? s.count > result.count : ms < result.ms;
      entry.record =
        success && !!target && beat(target) && (!previous || beat(previous));
      entry.xp = success
        ? Math.round(
            s.count * 1.5 + 15 + (s.errors ? 0 : 20) + (entry.record ? 30 : 0),
          )
        : 0;
      const before = new Set(
        achievements()
          .filter((a) => a[4] >= a[5])
          .map((a) => a[0]),
      );
      const initialLevel = level();
      progress.history.unshift(entry);
      progress.xp += entry.xp;
      let extra = 0;
      for (const challenge of challenges()) {
        const key = entry.date + ":" + challenge.id;
        if (challenge.v >= challenge.max && !progress.claims[key]) {
          progress.claims[key] = true;
          extra += challenge.xp;
        }
      }
      progress.xp += extra;
      data.xp = progress.xp;
      feedback = {
        entry,
        extra,
        newLevel: level() > initialLevel,
        unlocked: achievements().filter(
          (a) => a[4] >= a[5] && !before.has(a[0]),
        ),
        ghostDelta: s.mode === "ghost" ? ms - s.base.ms : null,
      };
      return progress;
    } finally {
      data = { ...currentProgress, ...settings };
    }
  });
  if (!saved) feedback = null;
  render();
  if (saved && feedback.unlocked.length)
    notify("Новое достижение: " + feedback.unlocked[0][1]);
  else if (saved && feedback.extra)
    notify("Награда за испытания: +" + feedback.extra + " XP");
}

let historyPage = 0;
let currentProgress = emptyProgress();
let ready = false;
let registration;
let offlineReady = false;
let updateAfterSave = false;
let offlineError = false;

function historyControls() {
  const pages = Math.ceil(data.history.length / 50);
  if (pages <= 1) return "";
  return `<div class="row between section">
    <button class="btn smallbtn" onclick="turnPage(-1)" ${historyPage === 0 ? "disabled" : ""}>Назад</button>
    <span class="muted small">${historyPage + 1} / ${pages}</span>
    <button class="btn smallbtn" onclick="turnPage(1)" ${historyPage + 1 === pages ? "disabled" : ""}>Далее</button>
  </div>`;
}

function turnPage(delta) {
  historyPage += delta;
  render();
}

function settingsView() {
  const switches = [
    ["sound", "Звуковые сигналы", "При правильном и ошибочном нажатии"],
    ["mark", "Отмечать найденные числа", "Иначе найденные клетки исчезают"],
  ];
  return `<div class="panel">
    <h2>Внешний вид и игра</h2>
    <div class="settingrow">
      <label for="appearance">Тема интерфейса</label>
      <select id="appearance" onchange="setOption('dark',this.value==='auto'?null:this.value==='dark')">
        <option value="auto" ${data.dark === null ? "selected" : ""}>Как в системе</option>
        <option value="light" ${data.dark === false ? "selected" : ""}>Светлая</option>
        <option value="dark" ${data.dark === true ? "selected" : ""}>Тёмная</option>
      </select>
    </div>
    ${switches
      .map(
        ([
          key,
          title,
          description,
        ]) => `<label class="settingrow"><span><strong>${title}</strong>
      <span class="muted small setting-detail">${description}</span></span>
      <input class="toggle" type="checkbox" ${data[key] ? "checked" : ""} onchange="setOption('${key}',this.checked)">
    </label>`,
      )
      .join("")}
  </div>
  ${section(
    "Локальные данные",
    `<div class="panel">
    <div class="settingrow"><div><h3>Резервная копия</h3><p class="muted small">История, награды, XP и настройки</p></div>
      <button class="btn" onclick="exportData()">Экспорт</button></div>
    <div class="settingrow"><div><h3>Восстановление из JSON</h3><p class="muted small">Заменяет текущий прогресс</p></div>
      <button class="btn" onclick="document.getElementById('backupFile').click()">Импорт</button>
      <input hidden type="file" id="backupFile" accept=".json,application/json" onchange="importData(this)"></div>
    <div class="settingrow"><div><h3>Сброс прогресса</h3><p class="muted small">Удаляет историю, XP и награды</p></div>
      <button class="btn danger" onclick="resetData()">Сбросить</button></div>
  </div>`,
  )}
  ${section(
    "Установка и автономная работа",
    `<div class="panel stack">
    <p id="offlineStatus" role="status">${offlineMessage()}</p>
    ${
      matchMedia("(display-mode: standalone)").matches || navigator.standalone
        ? ""
        : '<p class="muted">На iPhone и iPad открой приложение в Safari. Нажми «Поделиться» → «На экран Домой». Если появится переключатель «Открывать как веб-приложение», включи его.</p>'
    }
  </div>`,
  )}`;
}

function setOption(key, value) {
  data[key] = value;
  try {
    saveSettings(data);
  } catch {
    notify("Настройки действуют до закрытия страницы.");
  }
  applyTheme();
  if (view === "collection" && !session) render();
}

function applyProgress(progress) {
  currentProgress = progress;
  data = { ...data, ...progress };
  if (level() < (themes.find((theme) => theme[0] === data.theme)?.[4] ?? 1))
    data.theme = "classic";
  historyPage = Math.min(
    historyPage,
    Math.max(0, Math.ceil(data.history.length / 50) - 1),
  );
  render();
}

async function changeProgress(modify) {
  if (!ready || pending) return false;
  pending = true;
  render();
  try {
    applyProgress(await transactProgress(modify));
    return true;
  } catch {
    notify("Не удалось сохранить данные. Проверь доступ к хранилищу браузера.");
    return false;
  } finally {
    pending = false;
    render();
  }
}

async function exportData() {
  if (pending) return;
  try {
    const progress = await transactProgress();
    const backup = {
      format: "focus-grid",
      version: 1,
      progress,
      settings: cleanSettings(data),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "focus-grid-" + day() + ".json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  } catch {
    notify("Не удалось создать резервную копию.");
  }
}

async function importData(input) {
  const file = input.files[0];
  input.value = "";
  if (!file || pending) return;
  let backup;
  try {
    if (file.size > 50 * 1024 * 1024) throw new Error("Файл превышает 50 МБ.");
    backup = parseBackup(await file.text());
  } catch (error) {
    notify(
      error instanceof SyntaxError
        ? "Файл не содержит корректный JSON."
        : error.message,
    );
    return;
  }
  if (
    pending ||
    session ||
    !confirm("Заменить текущий прогресс данными из файла?")
  )
    return;
  if (await changeProgress(() => backup.progress)) {
    Object.assign(data, backup.settings);
    applyProgress(currentProgress);
    try {
      saveSettings(data);
      notify("Прогресс и настройки восстановлены.");
    } catch {
      notify(
        "Прогресс восстановлен. Настройки действуют до закрытия страницы.",
      );
    }
  }
}

async function resetData() {
  if (pending || !confirm("Удалить весь локальный прогресс?")) return;
  if (await changeProgress(emptyProgress)) {
    try {
      saveSettings(data);
    } catch {}
    notify("Прогресс сброшен.");
  }
}

function rememberCurrentScreen() {
  screenHistory.push({ view, feedback, scroll: window.scrollY });
}

function leaveTraining() {
  if (!session) return true;
  if (!confirm("Прервать текущую тренировку?")) return false;
  clearInterval(timer);
  session = null;
  return true;
}

function go(next) {
  if (pending || !ready || view === next) return;
  const wasPlaying = !!session;
  if (!leaveTraining()) return;
  if (!wasPlaying || screenHistory.at(-1)?.view !== view) rememberCurrentScreen();
  feedback = null;
  view = next;
  render();
  window.scrollTo(0, 0);
}

function goBack() {
  if (pending || !ready || !screenHistory.length || !leaveTraining()) return;
  const previous = screenHistory.pop();
  view = previous.view;
  feedback = previous.feedback;
  render();
  window.scrollTo(0, previous.scroll);
}

const mobileNav = {
  train: "Играть",
  daily: "Цели",
  badges: "Награды",
  stats: "Итоги",
  collection: "Палитры",
  settings: "Опции",
};

function render() {
  if (!ready) return;
  applyTheme();
  const [, title, subtitle] = navs.find((item) => item[0] === view);
  $("title").textContent = view === "home" ? "Focus Grid" : title;
  $("subtitle").textContent = subtitle;
  $("dateLabel").textContent = new Date().toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
  $("nav").innerHTML = navs
    .map(
      ([id, label]) =>
        `<button ${id === view ? 'class="active" aria-current="page"' : ""}
      aria-label="${label}" ${pending ? "disabled" : ""} onclick="go('${id}')">${ic(navIcons[id] || id)}
      <span class="nav-full">${label}</span><span class="nav-short">${mobileNav[id] || label}</span></button>`,
    )
    .join("");
  $("sideProfile").innerHTML = rankHTML();
  const pages = {
    home,
    train: session ? gameView : feedback ? resultView : trainView,
    daily: dailyView,
    stats: statsView,
    badges: badgesView,
    collection: collectionView,
    settings: settingsView,
  };
  $("content").innerHTML = pending
    ? '<div class="panel" role="status">Сохранение…</div>'
    : pages[view]();
  const sizeSelect = $("sizeSelect");
  if (sizeSelect) {
    sizeSelect.onchange = () => { size = Number(sizeSelect.value); };
    $("startTraining").onclick = () => {
      size = Number(sizeSelect.value);
      start();
    };
  }
  $("backButton").hidden = !screenHistory.length;
  $("backButton").disabled = pending;
  document.body.classList.toggle("playing", !!session);
  if (session) syncBoard();
  $("updateNotice").hidden = !registration?.waiting || !!session || pending;
  if (updateAfterSave && !session && !pending) location.reload();
}

function offlineMessage() {
  if (offlineReady)
    return "Ресурсы сохранены. Можно открыть приложение без интернета.";
  if (offlineError)
    return "Не удалось подготовить автономный запуск. Открой приложение по HTTPS и перезагрузи страницу.";
  return "Подготовка автономного запуска…";
}

function updateOfflineStatus() {
  if ($("offlineStatus")) $("offlineStatus").textContent = offlineMessage();
  $("updateNotice").hidden =
    !registration?.waiting || !!session || pending || !ready;
}

async function registerWorker() {
  if (!("serviceWorker" in navigator)) {
    offlineError = true;
    updateOfflineStatus();
    return;
  }
  let hasController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (hasController) {
      updateAfterSave = true;
      if (!session && !pending) location.reload();
    }
    hasController = true;
  });
  try {
    registration = await navigator.serviceWorker.register("./sw.js", {
      updateViaCache: "none",
    });
    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      worker?.addEventListener("statechange", () => {
        if (worker.state === "redundant" && !offlineReady) offlineError = true;
        updateOfflineStatus();
      });
    });
    $("installUpdate").onclick = () => {
      if (!session && !pending)
        registration.waiting?.postMessage({ type: "SKIP_WAITING" });
    };
    window.addEventListener("online", () =>
      registration.update().catch(() => {}),
    );
    updateOfflineStatus();
    await navigator.serviceWorker.ready;
    offlineReady = true;
    updateOfflineStatus();
  } catch {
    offlineError = true;
    updateOfflineStatus();
  }
}

async function initialize() {
  try {
    await openProgress();
    const progress = await transactProgress();
    ready = true;
    applyProgress(progress);
    for (const id of ["themeToggle", "dateLabel"]) $(id).hidden = false;
  } catch {
    ready = false;
    $("storageWarning").hidden = false;
    $("storageWarning").textContent =
      "Хранилище недоступно. Разреши хранение данных для сайта и перезагрузи страницу.";
    $("content").textContent = "";
  }
}

$("backButton").onclick = goBack;
$("themeToggle").onclick = () =>
  setOption("dark", !(data.dark ?? systemTheme.matches));
systemTheme.addEventListener?.("change", applyTheme);
let lastDay = day();
async function refreshProfile() {
  if (!ready || session || pending || document.hidden) return;
  const progress = await transactProgress().catch(() => null);
  if (
    progress &&
    !session &&
    !pending &&
    (day() !== lastDay ||
      progress.history.length !== data.history.length ||
      progress.xp !== data.xp)
  )
    applyProgress(progress);
  lastDay = day();
}
document.addEventListener("visibilitychange", refreshProfile);
setInterval(() => {
  if (day() !== lastDay) void refreshProfile();
}, 15000);
if (navigator.storage?.persist) {
  document.addEventListener(
    "click",
    () => navigator.storage.persist().catch(() => {}),
    { once: true },
  );
}
void initialize();
void registerWorker();
