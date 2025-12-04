const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Set viewport to ensure proper rendering
  await page.setViewport({ width: 1920, height: 1080 });

  // Navigate to the website
  await page.goto('http://localhost:3333', { waitUntil: 'networkidle2' });

  // Wait a bit for everything to load
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Take screenshot of the first section
  // Calculate position to capture center of first section
  await page.screenshot({
    path: './public/facebook-cover-820x312.png',
    clip: {
      x: (1920 - 820) / 2,  // Center horizontally
      y: ((1080 - 312) / 2) - 70,  // Center vertically
      width: 820,
      height: 312
    }
  });

  console.log('Screenshot saved as facebook-cover-820x312.png');
  console.log('Dimensions: 820 × 312 pixels (Facebook cover size)');

  await browser.close();
})();
