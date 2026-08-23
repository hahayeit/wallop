const DEFAULT_COLOR = "#0f0f0f";

const PRESETS = [
  { name: "YouTube dark", color: "#0f0f0f" },
  { name: "Charcoal", color: "#1a1a1a" },
  { name: "Navy", color: "#0b1d36" },
  { name: "Forest", color: "#102016" },
  { name: "Burgundy", color: "#2a1014" },
  { name: "Slate", color: "#1e293b" },
  { name: "Midnight", color: "#111827" },
  { name: "Grape", color: "#1b1328" },
  { name: "Cream", color: "#f4efe6" },
  { name: "Paper", color: "#ffffff" },
];

const enabledEl = document.getElementById("enabled");
const colorEl = document.getElementById("color");
const hexEl = document.getElementById("hex");
const presetsEl = document.getElementById("presets");
const resetEl = document.getElementById("reset");

function normalizeHex(value) {
  const raw = String(value || "").trim();
  const hex = raw.startsWith("#") ? raw : `#${raw}`;
  if (/^#[0-9a-fA-F]{6}$/.test(hex)) return hex.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
    const [, r, g, b] = hex;
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return null;
}

function setForm(color, enabled) {
  const hex = normalizeHex(color) || DEFAULT_COLOR;
  colorEl.value = hex;
  hexEl.value = hex.toUpperCase();
  document.body.classList.toggle("is-disabled", !enabled);
  enabledEl.checked = enabled;
  for (const button of presetsEl.querySelectorAll(".preset")) {
    button.setAttribute("aria-pressed", String(button.dataset.color === hex));
  }
}

async function save(partial) {
  const current = await chrome.storage.sync.get({
    enabled: false,
    color: DEFAULT_COLOR,
  });
  const next = { ...current, ...partial };
  if (partial.color) {
    const hex = normalizeHex(partial.color);
    if (!hex) return;
    next.color = hex;
  }
  await chrome.storage.sync.set(next);
  setForm(next.color, next.enabled);
}

PRESETS.forEach((preset) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "preset";
  button.dataset.color = preset.color;
  button.title = preset.name;
  button.setAttribute("aria-label", preset.name);
  button.style.background = preset.color;
  button.addEventListener("click", () => save({ color: preset.color, enabled: true }));
  presetsEl.append(button);
});

enabledEl.addEventListener("change", () => save({ enabled: enabledEl.checked }));
colorEl.addEventListener("input", () => save({ color: colorEl.value, enabled: true }));
hexEl.addEventListener("change", () => {
  const hex = normalizeHex(hexEl.value);
  if (hex) save({ color: hex, enabled: true });
  else hexEl.value = colorEl.value.toUpperCase();
});
resetEl.addEventListener("click", () => save({ color: DEFAULT_COLOR, enabled: false }));

chrome.storage.sync.get({ enabled: false, color: DEFAULT_COLOR }, ({ enabled, color }) => {
  setForm(color, enabled);
});
