// photo.js — 100% Self-Contained Official Vector Logos (Zero External URLs Needed)
const ICONS = {
  chatgpt: `<svg viewBox="0 0 24 24" fill="#10A37F"><path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.5 2.01 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.73-7.07zm-9.02 12.6a4.47 4.47 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.78.78 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.07.07 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.66zM2.34 7.9a4.48 4.48 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.07.07 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85L13.1 8.36l2.02-1.16a.07.07 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.66zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.37-3.45l-.14.08-4.78 2.76a.78.78 0 0 0-.39.68v6.72zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z"/></svg>`,
  claude: `<svg viewBox="0 0 24 24" fill="#D97757"><path d="M12 1.5L14.4 8.6L21.5 7.5L16.2 12.5L21.5 17.5L14.4 16.4L12 23.5L9.6 16.4L2.5 17.5L7.8 12.5L2.5 7.5L9.6 8.6L12 1.5Z"/></svg>`,
  gemini: `<svg viewBox="0 0 24 24"><defs><linearGradient id="gemG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4285F4"/><stop offset="50%" stop-color="#9B72CB"/><stop offset="100%" stop-color="#D96570"/></linearGradient></defs><path fill="url(#gemG)" d="M12 2C12 7.8 16.2 12 22 12C16.2 12 12 16.2 12 22C12 16.2 7.8 12 2 12C7.8 12 12 7.8 12 2Z"/></svg>`,
  perplexity: `<svg viewBox="0 0 24 24" fill="none" stroke="#20808D" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M5 5l14 14M19 5L5 19M6 4h12v16H6z"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="CURRENT"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0112 6.84c.85 0 1.7.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .26.18.58.69.48A10.02 10.02 0 0022 12.02C22 6.48 17.52 2 12 2z"/></svg>`,
  gmail: `<svg viewBox="0 0 24 24"><path fill="#EA4335" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>`,
  notion: `<svg viewBox="0 0 24 24" fill="CURRENT"><path d="M4.5 3.5L15.8 2.7c1.4-.1 1.8.3 2.6.9l2.4 1.7c.4.3.5.6.5 1.1v13.8c0 .9-.3 1.4-1.4 1.5l-12.5.7c-.8.1-1.2-.1-1.6-.6l-2.5-3.2c-.4-.6-.6-1-.6-1.7V4.9c0-.8.3-1.3 1.8-1.4zm3.8 4.8v9.4h1.7v-6.1l4.4 6.1h1.9V8.3h-1.7v5.8l-4.2-5.8H8.3z"/></svg>`,
  drive: `<svg viewBox="0 0 24 24"><polygon fill="#0F9D58" points="8.5,3 15.5,3 9,14.5 2,14.5"/><polygon fill="#FFCD40" points="15.5,3 22,14.5 15.5,14.5 9,3"/><polygon fill="#4285F4" points="2,14.5 22,14.5 18.5,20.5 5.5,20.5"/></svg>`,
  slack: `<svg viewBox="0 0 24 24"><path fill="#E01E5A" d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z"/><path fill="#36C5F0" d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5z"/><path fill="#2EB67D" d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5z"/><path fill="#ECB22E" d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z"/></svg>`,
  figma: `<svg viewBox="0 0 24 24"><circle cx="15" cy="12" r="3" fill="#1ABCFE"/><path d="M9 3h3v6H9a3 3 0 1 1 0-6z" fill="#F24E1E"/><path d="M12 3h3a3 3 0 1 1 0 6h-3V3z" fill="#FF7262"/><path d="M9 9h3v6H9a3 3 0 1 1 0-6z" fill="#A259FF"/><path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="#0ACF83"/></svg>`,
  vscode: `<svg viewBox="0 0 24 24" fill="#007ACC"><path d="M17 2l5 2.5v15L17 22l-9-8-4 3-2-1.5L7 12 2 8.5 4 7l4 3 9-8z"/></svg>`,
  jira: `<svg viewBox="0 0 24 24" fill="#2684FF"><polygon points="12,2 22,12 12,22 2,12"/><polygon points="12,7 17,12 12,17 7,12" fill="#fff"/></svg>`,
  copilot: `<svg viewBox="0 0 24 24" fill="#0EA5E9"><rect x="3" y="6" width="18" height="12" rx="6"/><circle cx="9" cy="12" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/></svg>`,
  mistral: `<svg viewBox="0 0 24 24" fill="#F59E0B"><rect x="3" y="4" width="4" height="16"/><rect x="17" y="4" width="4" height="16"/><rect x="7" y="8" width="4" height="4"/><rect x="13" y="8" width="4" height="4"/><rect x="10" y="12" width="4" height="4"/></svg>`,
  huggingface: `<svg viewBox="0 0 24 24" fill="#FBBF24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.4" fill="#111"/><circle cx="15" cy="10" r="1.4" fill="#111"/><path d="M8 14c1.5 2.2 6.5 2.2 8 0" stroke="#111" stroke-width="1.6" fill="none"/></svg>`,
  meta: `<svg viewBox="0 0 24 24" fill="none" stroke="#0668E1" stroke-width="2.4"><path d="M6.5 16.5C4 16.5 2.5 14.5 2.5 12c0-2.8 2-5 4.5-5 2.2 0 3.7 1.8 5 4.2 1.3-2.4 2.8-4.2 5-4.2 2.5 0 4.5 2.2 4.5 5 0 2.5-1.5 4.5-4 4.5-2.1 0-3.6-1.5-5.5-4.5-1.9 3-3.4 4.5-5.5 4.5z"/></svg>`,
  linear: `<svg viewBox="0 0 24 24" fill="#5E6AD2"><circle cx="12" cy="12" r="9"/><path d="M5 14l5 5M4 10l10 10M6 6l12 12" stroke="#fff" stroke-width="1.5"/></svg>`,
  dropbox: `<svg viewBox="0 0 24 24" fill="#0061FF"><polygon points="7,4 12,7.5 7,11 2,7.5"/><polygon points="17,4 22,7.5 17,11 12,7.5"/><polygon points="7,12 12,15.5 7,19 2,15.5"/><polygon points="17,12 22,15.5 17,19 12,15.5"/></svg>`,
  discord: `<svg viewBox="0 0 24 24" fill="#5865F2"><rect x="3" y="6" width="18" height="12" rx="5"/><circle cx="9" cy="12" r="1.6" fill="#fff"/><circle cx="15" cy="12" r="1.6" fill="#fff"/></svg>`
};

function renderAllIcons() {
  document.querySelectorAll("[data-app]").forEach((el) => {
    const key = el.getAttribute("data-app").toLowerCase().replace(/\s+/g, "");
    const isDark = el.hasAttribute("data-dark");
    let svg = ICONS[key] || ICONS.gemini;
    svg = svg.replace(/CURRENT/g, isDark ? "#FFFFFF" : "#181717");
    el.innerHTML = svg;
    const svgEl = el.querySelector("svg");
    if (svgEl) {
      svgEl.style.width = isDark ? "18px" : "56%";
      svgEl.style.height = isDark ? "18px" : "56%";
    }
  });
}

renderAllIcons();
