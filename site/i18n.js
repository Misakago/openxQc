const LANGS = ["zh", "en", "ja", "ko"];
const PATH_OF = { zh: "/", en: "/en", ja: "/ja", ko: "/ko" };
const HTML_LANG = { zh: "zh-CN", en: "en", ja: "ja", ko: "ko" };
const NEXT_LABEL = { zh: "EN", en: "日本語", ja: "한국어", ko: "中文" };

function browserLang() {
  const list = navigator.languages || [navigator.language || "en"];
  for (const raw of list) {
    const n = String(raw).toLowerCase();
    if (n.startsWith("zh")) return "zh";
    if (n.startsWith("ja")) return "ja";
    if (n.startsWith("ko")) return "ko";
    if (n.startsWith("en")) return "en";
  }
  return "en";
}

function pathLang() {
  const path = location.pathname;
  if (/\/en(\.html)?$/.test(path)) return "en";
  if (/\/ja(\.html)?$/.test(path)) return "ja";
  if (/\/ko(\.html)?$/.test(path)) return "ko";
  return null;
}

function savedLang() {
  try {
    const saved = localStorage.getItem("openxqc-lang");
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* private mode */
  }
  return null;
}

function detectLang() {
  const query = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(query)) return query;
  return pathLang() || savedLang() || browserLang();
}

let LANG = detectLang();
document.documentElement.lang = HTML_LANG[LANG];

function t(key) {
  const row = STR[key];
  if (!row) return key;
  return row[LANG] || row.en || row.zh || key;
}

function tf(key, vars) {
  return t(key).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
}

function quoteLine(item) {
  if (LANG === "zh") return item.zh;
  if (LANG === "ja") return item.ja || item.quote;
  if (LANG === "ko") return item.ko || item.quote;
  return item.quote;
}
