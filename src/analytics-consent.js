const measurementId = "G-8CLXE05DZR";
const storageKey = "midaway-ro-analytics-v1";
const disableKey = "ga-disable-" + measurementId;

function readChoice() {
  try {
    return JSON.parse(localStorage.getItem(storageKey))?.choice;
  } catch {
    return undefined;
  }
}

function clearAnalyticsCookies() {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!/^_ga(?:_|$)/.test(name)) continue;

    const removal = name + "=; Max-Age=0; Path=/";
    document.cookie = removal;
    if (/(^|\.)midaway\.ro$/.test(location.hostname)) {
      document.cookie = removal + "; Domain=midaway.ro";
    }
  }
}

function startAnalytics() {
  window[disableKey] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.append(tag);
}

const styles = document.createElement("style");
styles.textContent = `
  #midaway-cookie-panel, #midaway-cookie-settings {
    position: fixed;
    left: 12px;
    bottom: 12px;
    z-index: 1000;
    font: 15px/1.5 system-ui, sans-serif;
  }
  #midaway-cookie-panel {
    box-sizing: border-box;
    width: min(460px, calc(100vw - 24px));
    padding: 16px;
    background: #fffaf3;
    color: #29211e;
    border: 1px solid #d6c7ba;
    border-radius: 14px;
    box-shadow: 0 6px 20px #0002;
  }
  #midaway-cookie-panel[hidden], #midaway-cookie-settings[hidden] {
    display: none !important;
  }
  #midaway-cookie-panel p { margin: 0 0 10px; }
  #midaway-cookie-panel a { color: #425e58; }
  #midaway-cookie-panel div {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  #midaway-cookie-panel button, #midaway-cookie-settings {
    padding: 8px 14px;
    border: 1px solid #8b2c34;
    border-radius: 8px;
    background: #8b2c34;
    color: white;
    font: 15px/1.5 system-ui, sans-serif;
    cursor: pointer;
  }
`;
document.head.append(styles);

const controls = document.createElement("div");
controls.innerHTML = `
  <section id="midaway-cookie-panel" aria-label="Preferin&#539;e cookie-uri" hidden>
    <p>Folosim Google Analytics pentru a m&#259;sura vizitele, cu acordul t&#259;u.</p>
    <a href="/politica-cookies">Politica privind cookie-urile</a>
    <div>
      <button type="button">Accept statisticile</button>
      <button type="button">Refuz statisticile</button>
    </div>
  </section>
  <button id="midaway-cookie-settings" type="button" aria-controls="midaway-cookie-panel" hidden>
    Set&#259;ri cookie-uri
  </button>
`;
document.body.append(controls);

const panel = controls.querySelector("section");
const [accept, refuse] = panel.querySelectorAll("button");
const settings = controls.querySelector("#midaway-cookie-settings");
const choice = readChoice();

window[disableKey] = true;
if (choice === "accepted") startAnalytics();
else clearAnalyticsCookies();

panel.hidden = choice === "accepted" || choice === "refused";
settings.hidden = !panel.hidden;

function saveChoice(next) {
  const hadAnalytics = window[disableKey] === false;
  let saved = false;

  try {
    localStorage.setItem(storageKey, JSON.stringify({
      choice: next,
      decidedAt: new Date().toISOString(),
    }));
    saved = true;
  } catch {
    // The choice still applies to the current page.
  }

  if (next === "refused") {
    window[disableKey] = true;
    clearAnalyticsCookies();
  } else if (!hadAnalytics) {
    startAnalytics();
  }

  panel.hidden = true;
  settings.hidden = false;
  settings.focus();

  if (next === "refused" && hadAnalytics && saved) {
    location.reload();
  }
}

accept.addEventListener("click", () => saveChoice("accepted"));
refuse.addEventListener("click", () => saveChoice("refused"));
settings.addEventListener("click", () => {
  panel.hidden = false;
  settings.hidden = true;
  accept.focus();
});

const labels = {
    ro: {
      panel: "Preferin\u021be cookie-uri",
      text: "Folosim Google Analytics pentru a m\u0103sura vizitele, cu acordul t\u0103u.",
      link: "Politica privind cookie-urile",
      accept: "Accept statisticile",
      refuse: "Refuz statisticile",
      settings: "Set\u0103ri cookie-uri",
    },
    en: {
      panel: "Cookie preferences",
      text: "We use optional Google Analytics cookies to understand how visitors use our website.",
      link: "Cookie Policy",
      accept: "Accept analytics",
      refuse: "Decline analytics",
      settings: "Cookie settings",
    },
  };
  
  function syncCookieLanguage() {
    const buttons = document.querySelectorAll('[aria-label="Language switch"] button');
    const active = Array.from(buttons).find(button =>
      button.getAttribute("aria-pressed") === "true" ||
      button.style.background === "var(--accent)"
    );
  
    const pageLanguage = active?.textContent.trim() || document.documentElement.lang;
    const language = pageLanguage.toLowerCase().startsWith("en") ? "en" : "ro";
    if (panel.lang === language) return;
  
    const text = labels[language];
    panel.lang = language;
    settings.lang = language;
    panel.setAttribute("aria-label", text.panel);
    panel.querySelector("p").textContent = text.text;
    panel.querySelector("a").textContent = text.link;
    accept.textContent = text.accept;
    refuse.textContent = text.refuse;
    settings.textContent = text.settings;
  }
  
  const languageObserver = new MutationObserver(syncCookieLanguage);
  languageObserver.observe(document.getElementById("root"), {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["aria-pressed", "style"],
  });
  languageObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  syncCookieLanguage();