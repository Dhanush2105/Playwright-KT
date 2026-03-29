import { test, expect } from '@playwright/test';
import { userInfo } from 'node:os';
import { chromium, devices } from '@playwright/test';
test('has titl2e', async ({  }) => {

  const browser = await chromium.launch({
    headless: false,
  });

  const context = await browser.newContext({
    viewport: {
      width: 1280,
      height: 720,
    },
  });

  const page = await context.newPage();
  await page.goto('C:\\Users\\Dhanushkodi.narayan\\Downloads\\assertion.html');



 
});

test.only('to test assertion', async ({page}) => {
  await page.goto('file:///C:/Users/Dhanushkodi.narayan/Downloads/frame.html');

  const frame1 = page.frame('emailFrame');

  if(frame1) {
     await frame1.getByPlaceholder('Enter your email').fill('test@example.com');
  }
 

  const frame2 = page.frameLocator('#outerFrame');
  const nestedFrame = frame2.frameLocator('#innerFrame');
  
  await nestedFrame.getByPlaceholder('Enter command').fill('Dhanushkodi');

  await page.pause();

   
});







