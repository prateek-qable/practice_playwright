import { Browser, chromium, Page, test } from '@playwright/test';
import path from 'path';




// test("Download Files", async ({ page }) => {
//     await page.goto("https://www.lambdatest.com/selenium-playground/generate-file-to-download-demo");
//     await page.type("#textbox", "This is a sample file to download using Playwright");
//     await page.click("id=create")

//     const download = await Promise.all([
//         page.waitForEvent("download"),
//         page.click("id=link-to-download")
//     ])

//     const fileName = download[0].suggestedFilename;
//     await  download[0].saveAs(fileName);
// });

// test.only("Upload Files", async ({ page }) => {
//     await page.goto("https://blueimp.github.io/jQuery-File-Upload/");
//     await page.setInputFiles("input[type='file']", "[Upload_Images_Files/applecolor.png]");
// })
test("Single File upload", async ({ }) => {
    const browser: Browser = await chromium.launch({ headless: false, channel: 'chrome' });
    const page: Page = await browser.newPage();

    await page.goto("https://cgi-lib.berkeley.edu/ex/fup.html");

    //Single file upload
    await page.locator("input[name='upfile']").setInputFiles("Upload_Images_Files/applecolor.png");
    await page.waitForTimeout(5000);

    await page.locator("input[name='upfile']").setInputFiles([]);
    await page.waitForTimeout(10000);
});


test.only("Multiple File upload", async ({ }) => {
    const browser: Browser = await chromium.launch({ headless: false, channel: 'chrome' });
    const page: Page = await browser.newPage();

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

    //Multiple file upload
    await page.locator("input[name='filesToUpload']").setInputFiles([
            path.join("Upload_Images_Files/applecolor.png"),
            path.join("Upload_Images_Files/images.png"),
            path.join("Upload_Images_Files/_BFS YOGA CERTIFICATES-images-6 (1).jpg")]);

            
        //await page.locator("text=applecolor.png");
        //await page.isVisible("text=images.png");
        //await page.isVisible("text=_BFS YOGA CERTIFICATES-images-6 (1).jpg");
        
            await page.waitForTimeout(10000);
    //deselect the files
    await page.locator("input[name='filesToUpload']").setInputFiles([]);
    await page.waitForTimeout(10000);        

});