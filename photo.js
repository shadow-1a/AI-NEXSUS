// photo.js — Automatic Brand Logo Resolver for AI Nexus
const LOGO_CDN = "https://simpleicons.org";

const BRAND_MAP = {
  chatgpt: { slug: "openai", color: "10A37F" },
  claude: { slug: "anthropic", color: "D97757" },
  gemini: { slug: "googlegemini", color: "4285F4" },
  perplexity: { slug: "perplexity", color: "20808D" },
  copilot: { slug: "githubcopilot", color: "000000" },
  mistral: { slug: "mistralai", color: "F59E0B" },
  huggingface: { slug: "huggingface", color: "FBBF24" },
  meta: { slug: "meta", color: "0668E1" },
  github: { slug: "github", color: "181717" },
  gmail: { slug: "gmail", color: "EA4335" },
  notion: { slug: "notion", color: "000000" },
  drive: { slug: "googledrive", color: "4285F4" },
  slack: { slug: "slack", color: "E01E5A" },
  figma: { slug: "figma", color: "F24E1E" },
  vscode: { slug: "visualstudiocode", color: "007ACC" },
  jira: { slug: "jira", color: "0052CC" },
  linear: { slug: "linear", color: "5E6AD2" },
  dropbox: { slug: "dropbox", color: "0061FF" },
  discord: { slug: "discord", color: "5865F2" },
  trello: { slug: "trello", color: "0079BF" }
};

function loadBrandIcons() {
  document.querySelectorAll("[data-app]").forEach((el) => {
    const rawName = el.getAttribute("data-app").trim();
    const key = rawName.toLowerCase().replace(/\s+/g, "");
    const isDarkCard = el.hasAttribute("data-dark");
    const brand = BRAND_MAP[key] || { slug: key, color: isDarkCard ? "FFFFFF" : "111827" };

    // Use white icon on dark glass cards for monochrome brands like GitHub & Notion
    const finalColor =
      isDarkCard && (brand.color === "181717" || brand.color === "000000")
        ? "FFFFFF"
        : brand.color;

    const img = document.createElement("img");
    img.src = `${LOGO_CDN}/${brand.slug}/${finalColor}`;
    img.alt = rawName;
    img.loading = "lazy";

    // Automatic clean fallback badge if offline or brand slug not found
    img.onerror = () => {
      el.innerHTML = `<span style="font-weight:800;font-size:13px;color:#${finalColor}">${rawName.slice(0, 2).toUpperCase()}</span>`;
    };

    el.innerHTML = "";
    el.appendChild(img);
  });
}

document.addEventListener("DOMContentLoaded", loadBrandIcons);
