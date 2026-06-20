const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1200, height: 750 });

  // 1. Load the home page
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'shot_home.png', fullPage: false });
  console.log('HOME screenshot saved');

  // 2. Submit "chill" mood
  await page.selectOption('select', 'chill');
  await page.click('button[type="submit"]');
  await page.waitForSelector('.result', { timeout: 5000 });
  await page.screenshot({ path: 'shot_result.png', fullPage: false });
  console.log('RESULT screenshot saved');

  await browser.close();
})();
