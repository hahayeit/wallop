const STYLE_ID = "wallop-youtube-background";
const DEFAULT_COLOR = "#0f0f0f";

const LAYOUT_SELECTOR = [
  "ytd-app",
  "ytd-page-manager",
  "#page-manager",
  "#content",
  "ytd-browse",
  "ytd-watch-flexy",
  "ytd-watch-metadata",
  "ytd-comments",
  "ytd-item-section-renderer",
  "ytd-watch-next-secondary-results-renderer",
  "ytd-rich-grid-renderer",
  "ytd-two-column-browse-results-renderer",
  "ytd-section-list-renderer",
  "ytd-masthead",
  "#masthead-container",
  "#background.ytd-masthead",
  "#frosted-glass",
  "ytd-feed-filter-chip-bar-renderer",
  "#chips-wrapper",
  "yt-page-header-renderer",
  "yt-page-header-view-model",
  "ytd-tabbed-page-header",
  "ytd-c4-tabbed-header-renderer",
  "tp-yt-app-header",
  "#page-header",
  "#page-header-container",
  "#channel-header",
  "#channel-header-container",
  "#inner-header-container",
  "#tabs-container",
  "#tabs-inner-container",
  "#channel-container",
  "#columns",
  "#primary",
  "#secondary",
  "#primary-inner",
  "#secondary-inner",
  "#below",
  "#related",
  "#full-bleed-container",
  "#player-container-outer",
  "#player-container-inner",
  "tp-yt-app-drawer",
  "#guide-content",
  "#guide-inner-content",
  "ytd-guide-renderer",
  "ytd-mini-guide-renderer",
  "ytd-engagement-panel-section-list-renderer",
  "ytd-playlist-panel-renderer",
  "ytd-playlist-panel-renderer #container",
  "ytd-playlist-panel-renderer #playlist-items",
  "ytd-playlist-panel-renderer #items",
  "ytd-playlist-panel-renderer .header",
  "ytd-playlist-panel-renderer ytd-playlist-panel-video-renderer",
  "#playlist",
  "ytd-playlist-header-renderer",
  "ytd-playlist-sidebar-renderer",
  "ytd-playlist-sidebar-primary-info-renderer",
  "ytd-playlist-video-list-renderer",
  "ytd-browse[page-subtype='playlist']",
  "#container.ytd-searchbox",
];

function normalizeHex(value) {
  const raw = String(value || "").trim();
  const hex = raw.startsWith("#") ? raw : `#${raw}`;
  if (/^#[0-9a-fA-F]{6}$/.test(hex)) return hex.toLowerCase();
  return DEFAULT_COLOR;
}

function hexToRgb(hex) {
  const value = normalizeHex(hex).slice(1);
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function rgbToHex({ r, g, b }) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function mix(hex, target, amount) {
  const a = hexToRgb(hex);
  const b = hexToRgb(target);
  return rgbToHex({
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount,
  });
}

function isLight(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}

function toRgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function variableDeclarations(color) {
  const base = normalizeHex(color);
  const light = isLight(base);
  const raised = mix(base, light ? "#000000" : "#ffffff", 0.08);
  const menu = mix(base, light ? "#000000" : "#ffffff", 0.12);
  const text = light ? "#0f0f0f" : "#f1f1f1";
  const secondary = light ? "#606060" : "#aaaaaa";
  const inverse = light ? "#ffffff" : "#0f0f0f";

  return `
    --yt-spec-base-background: ${base} !important;
    --yt-spec-raised-background: ${raised} !important;
    --yt-spec-menu-background: ${menu} !important;
    --yt-spec-brand-background-solid: ${base} !important;
    --yt-spec-brand-background-primary: ${base} !important;
    --yt-spec-brand-background-secondary: ${raised} !important;
    --yt-spec-general-background-a: ${base} !important;
    --yt-spec-general-background-b: ${raised} !important;
    --yt-spec-general-background-c: ${menu} !important;
    --yt-spec-additive-background: ${raised} !important;
    --yt-spec-static-brand-black: ${base} !important;
    --yt-spec-static-overlay-background-heavy: ${toRgba(base, 0.8)} !important;
    --yt-spec-themed-overlay-background: ${base} !important;
    --yt-spec-text-primary: ${text} !important;
    --yt-spec-text-secondary: ${secondary} !important;
    --yt-spec-text-primary-inverse: ${inverse} !important;
    --yt-spec-frosted-glass-desktop: ${base} !important;
    --yt-frosted-glass-desktop: ${base} !important;
    --yt-sys-color-baseline--base-background: ${base} !important;
    --yt-sys-color-baseline--raised-background: ${raised} !important;
    --yt-sys-color-baseline--menu-background: ${menu} !important;
    --yt-sys-color-baseline--additive-background: ${raised} !important;
    --yt-sys-color-baseline--solid-background-inverse: ${base} !important;
    --yt-sys-color-baseline--static-white-background: ${base} !important;
    --yt-sys-color-baseline--tonal-background: ${raised} !important;
    --yt-sys-color-baseline--overlay-background-solid: ${base} !important;
    --yt-sys-color-baseline--text-primary: ${text} !important;
    --yt-sys-color-baseline--text-secondary: ${secondary} !important;
    --yt-sys-color-baseline--text-primary-inverse: ${inverse} !important;
    --yt-sys-color-baseline--wordmark-text: ${text} !important;
    --yt-deprecated-general-background-a: ${base} !important;
    --yt-deprecated-general-background-b: ${raised} !important;
    --yt-deprecated-general-background-c: ${menu} !important;
    --yt-deprecated-dark-surface-100: ${base} !important;
    --yt-deprecated-luna-black: ${base} !important;
    --yt-lightsource-section1-color: ${base} !important;
    --yt-lightsource-section2-color: ${raised} !important;
    --yt-lightsource-section3-color: ${menu} !important;
    --yt-lightsource-section4-color: ${menu} !important;
    --yt-lightsource-primary-title-color: ${text} !important;
    --yt-lightsource-secondary-title-color: ${secondary} !important;
    --yt-active-playlist-panel-background-color: ${raised} !important;
    --paper-dialog-background-color: ${menu} !important;
    --paper-listbox-background-color: ${menu} !important;
    --app-drawer-content-container-background-color: ${base} !important;
  `;
}

function isYouTubePageBackground(value) {
  const v = String(value).trim().toLowerCase().replace(/\s+/g, "");
  const dark = document.documentElement.hasAttribute("dark");
  if (dark) {
    return (
      v === "#0f0f0f" ||
      v === "#000" ||
      v === "#000000" ||
      v === "rgb(15,15,15)" ||
      v === "rgb(0,0,0)" ||
      v === "rgb(33,33,33)" ||
      v === "rgb(24,24,24)" ||
      v === "rgb(18,18,18)" ||
      /^rgba\(15,15,15,0\.(8|9|95|98)\)$/.test(v) ||
      /^rgba\(0,0,0,0\.(8|9|95|98)\)$/.test(v)
    );
  }
  return (
    v === "#fff" ||
    v === "#ffffff" ||
    v === "#f9f9f9" ||
    v === "#f1f1f1" ||
    v === "rgb(255,255,255)" ||
    v === "rgb(249,249,249)" ||
    v === "rgb(241,241,241)"
  );
}

const hashedVarNames = new Set();

function collectHashedVarNames() {
  const styles = getComputedStyle(document.documentElement);
  for (let i = 0; i < styles.length; i += 1) {
    const name = styles[i];
    if (!name || !name.startsWith("--t")) continue;
    if (isYouTubePageBackground(styles.getPropertyValue(name))) {
      hashedVarNames.add(name);
    }
  }
}

function hashedBackgroundVars(color) {
  const base = normalizeHex(color);
  return [...hashedVarNames].map((name) => `${name}: ${base} !important;`).join("\n");
}

function buildCss(color) {
  const base = normalizeHex(color);
  const vars = variableDeclarations(base);
  const hashed = hashedBackgroundVars(base);
  const layout = LAYOUT_SELECTOR.map((sel) => `html body ytd-app ${sel}`).join(",\n    ");

  return `
    html,
    html[dark],
    html[light],
    html[system-icons],
    html[darker-dark-theme],
    html *,
    body,
    ytd-app {
      ${vars}
      ${hashed}
    }

    html,
    body,
    ytd-app {
      background-color: ${base} !important;
    }

    ${layout} {
      background-color: ${base} !important;
    }

    html body ytd-app #frosted-glass,
    html body ytd-app #frosted-glass.with-chipbar,
    html body ytd-app ytd-masthead #background,
    html body ytd-app ytd-feed-filter-chip-bar-renderer #chips-wrapper {
      background-color: ${base} !important;
      background-image: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }

    html body ytd-app ytd-playlist-panel-renderer,
    html body ytd-app ytd-playlist-panel-renderer[collapsible],
    html body ytd-app ytd-playlist-panel-renderer[use-color-palette],
    html body ytd-app ytd-playlist-panel-renderer #container.ytd-playlist-panel-renderer,
    html body ytd-app ytd-playlist-panel-renderer .header.ytd-playlist-panel-renderer,
    html body ytd-app ytd-playlist-panel-renderer #playlist-items,
    html body ytd-app ytd-playlist-panel-renderer iron-list,
    html body ytd-app ytd-playlist-panel-video-renderer,
    html body ytd-app ytd-playlist-panel-video-renderer #container {
      background-color: ${base} !important;
      background-image: none !important;
    }
  `;
}

function buildShadowCss(color) {
  return `:host { ${variableDeclarations(color)} }`;
}

function ensureStyle(root, id, css) {
  const host = root === document ? document.documentElement : root;
  let style = (root.getElementById && root.getElementById(id)) || host.querySelector?.(`#${id}`);
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    host.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

function injectShadows(css) {
  const visit = (root) => {
    root.querySelectorAll("*").forEach((node) => {
      if (!node.shadowRoot) return;
      ensureStyle(node.shadowRoot, STYLE_ID, css);
      visit(node.shadowRoot);
    });
  };
  visit(document);
}

function removeShadows() {
  const visit = (root) => {
    root.querySelectorAll("*").forEach((node) => {
      if (!node.shadowRoot) return;
      node.shadowRoot.getElementById?.(STYLE_ID)?.remove();
      visit(node.shadowRoot);
    });
  };
  visit(document);
}

let lastCss = "";
let lastShadowCss = "";

function apply({ enabled, color }) {
  if (!enabled) {
    document.getElementById(STYLE_ID)?.remove();
    removeShadows();
    lastCss = "";
    lastShadowCss = "";
    return;
  }

  collectHashedVarNames();
  const css = buildCss(color);
  const shadowCss = buildShadowCss(color);
  ensureStyle(document, STYLE_ID, css);
  if (shadowCss !== lastShadowCss || !lastShadowCss) {
    injectShadows(shadowCss);
  }
  lastCss = css;
  lastShadowCss = shadowCss;
}

let lastSettings = { enabled: false, color: DEFAULT_COLOR };

function loadAndApply() {
  chrome.storage.sync.get({ enabled: false, color: DEFAULT_COLOR }, (settings) => {
    lastSettings = settings;
    apply(settings);
  });
}

loadAndApply();
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  if (changes.enabled || changes.color) loadAndApply();
});

document.addEventListener("yt-navigate-finish", () => apply(lastSettings));
document.addEventListener("yt-page-data-updated", () => apply(lastSettings));

const observer = new MutationObserver(() => {
  if (!lastSettings.enabled) return;
  if (!document.getElementById(STYLE_ID)) apply(lastSettings);
});
observer.observe(document.documentElement, { childList: true });

[0, 250, 1000].forEach((ms) => {
  setTimeout(() => {
    if (lastSettings.enabled) apply(lastSettings);
  }, ms);
});
