import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});
try {
const page=await browser.newPage();
for(const width of [1440,390]){
await page.setViewportSize({width,height:1000});await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
await page.locator('.hero-image img').evaluate(i=>i.decode());
await page.locator('.hero').screenshot({path:'qa/screenshots/hero-'+width+'.png'});
for(const button of await page.locator('.hero-actions a').all()){await button.hover();await page.waitForTimeout(500);console.log(width,await button.evaluate(e=>[e.hash,getComputedStyle(e).backgroundPosition,getComputedStyle(e.querySelector('svg')).transform]));}
}}finally{await browser.close();}
