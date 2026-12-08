import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import site from "./config.js";
import "./styles.css";

function updateMetadata(details = {}) {
  const { title, description, locale, url, ogImage } = details;
  if (title) document.title = title;
  if (locale) document.documentElement.lang = locale;

  let image = ogImage;
  if (ogImage && url) {
    try {
      image = new URL(ogImage, url.endsWith("/") ? url : url + "/").href;
    } catch {
      // Keep the configured image path when the site URL is incomplete.
    }
  }

  const tags = {
    'meta[name="description"]': description,
    'meta[property="og:title"]': title,
    'meta[property="og:description"]': description,
    'meta[property="og:url"]': url,
    'meta[property="og:image"]': image,
    'meta[name="twitter:title"]': title,
    'meta[name="twitter:description"]': description,
    'meta[name="twitter:image"]': image,
  };
  for (const [selector, content] of Object.entries(tags)) {
    if (content) document.querySelector(selector)?.setAttribute("content", content);
  }
  if (url) document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
}

function loadFont(font) {
  if (!font || font === "system" || !/^[\p{L}\d -]+$/u.test(font)) return;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = "https://fonts.googleapis.com/css2?family=" +
    encodeURIComponent(font).replaceAll("%20", "+") + ":wght@400;500;600;700;800&display=swap";
  document.head.append(stylesheet);
  document.documentElement.style.setProperty("--font", '"' + font + '", ui-sans-serif, system-ui, sans-serif');
}

updateMetadata(site.site);
loadFont(site.theme?.font);
createRoot(document.getElementById("root")).render(<App site={site} />);
