import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  
  // Функция для медленного скролла
  const autoScroll = async (page) => {
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 100;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= scrollHeight - window.innerHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 100);
      });
    });
  };

  const takeScreenshot = async (name, width, height, dpr) => {
    const page = await browser.newPage();
    
    // Устанавливаем deviceScaleFactor (DPR) для получения качества Retina / 4K
    await page.setViewport({ width, height, deviceScaleFactor: dpr });
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
    
    // Скроллим вниз для загрузки анимаций
    await autoScroll(page);
    
    // Возвращаемся наверх и ждем секунду
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise(r => setTimeout(r, 1000));
    
    // Сохраняем в PNG для сохранения абсолютной четкости текста
    await page.screenshot({ path: name, fullPage: true, type: 'png' });
    await page.close();
  };

  console.log('Десктоп Retina (1920x1080, плотность пикселей 2x)...');
  await takeScreenshot('portfolio_desktop_hq.png', 1920, 1080, 2);
  
  console.log('Мобайл Super Retina (390x844, плотность пикселей 3x)...');
  await takeScreenshot('portfolio_mobile_hq.png', 390, 844, 3);

  await browser.close();
  console.log('Готово!');
})();
