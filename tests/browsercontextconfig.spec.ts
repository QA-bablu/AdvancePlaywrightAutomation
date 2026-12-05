import { test, expect } from '@playwright/test';

test('browsercontext configue', async ({ browser }) => {

    const context = await browser.newContext(); // opens new browser instance

    const page = await context.newPage(); // creates new page

    await page.goto("https://www.google.com");

    console.log(await page.title());

    await expect(page).toHaveTitle("Google");

    await page.locator("#APjFqb").pressSequentially("ind");

    await page.locator("#G43f7e").nth(1).first().click();

});

test('login failed test', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    await page.locator("#username").fill("babluexert@gmail.com");
    await page.locator("[name='password']").fill("Bablu@143");
    await page.locator("[value='Sign In']").click();

    console.log(await page.locator("[style*='block']").textContent()); //text content will retrived

    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
});


test('handling child window', async ({ browser }) => {

    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const loc = page.locator("[href*='documents-request']");

    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        loc.click(),

    ]);

    const text = await newPage.locator("[href*='mentor@']").textContent();

    //console.log(text);

    //const arrayTxt = text?.split("@");

    //const arrayTxt = text?.text.split("@"):[];

    const arrayTxt = text?.split("@") ?? []

    const email = arrayTxt[1];

    await page.locator("#username").fill(email);

    await page.pause();

    console.log(await page.locator("#username").inputValue());

});


test('getting page title', async ({ browser }) => {

    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto("https://www.amazon.in/");

    const title = await page.title();

    await expect(title).toBe('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');

});

test('handling static dropdowns', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    await page.locator("#username").fill("babluexpert@gmail.com");
    await page.locator("#password").fill("Bablu@143");
    expect(await page.locator(".checkmark").last().isChecked()).toBeTruthy();
    await page.locator(".checkmark").last().click();
    expect(await page.locator(".checkmark").last().isChecked()).toBeTruthy();

    const dropDown = await page.locator("select.form-control");

    await dropDown.selectOption("consult");

    //await page.pause();

});

test('client app end-to-end flow', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const productName = "iphone 13 pro";

    await page.locator("#userEmail").fill("babluexpert@gmail.com");
    await page.locator("#userPassword").fill("Bablu@143");
    await page.locator("input.login-btn").click();
    const pageTitle = await page.title();

    expect(pageTitle).toBe("Let's Shop");

    const products = page.locator("div.card-body");

    await page.locator("div.card-body b").first().waitFor();

    const productTitles = await page.locator("div.card-body b").allTextContents();

    console.log(productTitles);

    for (let i = 0; i < productTitles.length; i++) {

        if (await products.nth(i).locator("b").textContent() === productName) {

            await products.nth(i).getByText(' Add To Cart').click();
            break;
        }

    }


    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.locator("div.cartSection h3").first().waitFor();

    const cartItems = await page.locator("div.cartSection h3").allTextContents();

    expect(cartItems.includes(productName)).toBeTruthy();

    await page.getByText('Checkout').click();

    await page.locator("div.item__title").first().waitFor();

    const checkoutItems = await page.locator("div.item__title").allTextContents();

    expect(checkoutItems.includes(" iphone 13 pro ")).toBeTruthy();

    await page.locator("[class='input txt']").first().fill("123");

    await page.locator("[class='input txt']").last().fill("bablu");

    await page.locator("[name='coupon']").fill("rahulshettyacademy");

    await page.getByRole('button', { name: 'Apply Coupon' }).click();

    await expect(page.getByText('* Coupon Applied')).toBeVisible();

    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 100 });


    let dropDown = await page.locator("section.ta-results");

    await dropDown.getByRole('button', { name: 'India' }).last().click();

    await page.getByText("Place Order ").click();

    const confirMsg = await page.locator("tbody h1").textContent();

    await expect(confirMsg).toBe(" Thankyou for the order. ");

    const orderId = await page.locator("label.ng-star-inserted").textContent();

    const aorderID = orderId?.split("|")[1].trim();

    console.log(aorderID);

    await page.getByText(" Orders History Page ").click();

    await page.locator("tbody tr").first().waitFor();

    let rows = await page.locator("tbody tr");

    let rowsName = await page.locator("tbody tr th").allTextContents();

    console.log(rowsName);

    for (let i = 0; i < rowsName.length; i++) {

        console.log(await rows.nth(i).locator("th").textContent())

        if (await rows.nth(i).locator("th").textContent() === aorderID) {

            await rows.nth(i).locator("button").first().click();
            break;
        }


    }

    expect(await page.locator("div.col-text").textContent()).toBe(aorderID);

});

test('playwright special locators', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");

    await page.getByLabel("Check me out if you Love IceCreams!").check();

    await page.getByLabel("Employed").check();

    await page.getByLabel("Gender").selectOption("Male");

    await page.getByPlaceholder("Password").fill("babblue");

    await page.getByRole("button", { name: 'submit' }).click();

    //const succMsg = await page.getByText(" The Form has been submitted successfully!.").textContent();



    await page.getByRole("link", { name: 'Shop' }).click();

    const element = page.locator("div.card-body").filter({ hasText: 'Blackberry' }).getByRole('button', { name: 'Add' });

    await element.scrollIntoViewIfNeeded();

    await element.click();

    console.log("clicked")


});

test('amazon.in test', async ({ page }) => {

    await page.goto("https://www.amazon.in/");

    const dropDown = await page.locator('#searchDropdownBox');

    dropDown.selectOption('search-alias=watches');

    await page.locator('#nav-search-submit-button').click();

    await page.locator("[href='/b/?_encoding=UTF8&node=7459781031&ref_=sv_top_ap_mega_2']").hover();

    //await page.pause();

});

test('file upload download', async ({ page }) => {

    page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    const downloadEvent = page.waitForEvent('download');

    await page.getByRole('button', { name: 'Download' }).click();

    await downloadEvent;

    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:/Users/Ramyabablu/Downloads/download.xlsx");



});
