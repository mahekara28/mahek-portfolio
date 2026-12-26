import { webkit } from "@playwright/test";

const home = "http://127.0.0.1:3157/";
const response = await fetch(home).catch(() => null);
if (!response?.ok || !(await response.text()).includes("mahek@desktop")) {
  throw new Error("Start the portfolio on " + home + " before opening the preview.");
}

// Use WebKit's own media defaults in an isolated, temporary preview window.
// The portfolio itself plays the audio. The preview sends no clicks or keys.
const browser = await webkit.launch({ headless: false });
try {
  const page = await browser.newPage({ viewport: null });
  await page.goto(home);
  if (!page.isClosed()) await page.waitForEvent("close", { timeout: 0 });
} finally {
  await browser.close();
}
