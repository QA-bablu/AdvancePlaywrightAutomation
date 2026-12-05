import { test, expect, BrowserContext} from '@playwright/test';

let webContext: BrowserContext;

test.beforeAll(async ({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("babluexpert@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Bablu@143");
    await page.getByRole('button', {name:"Login"}).click();
    await context.storageState({path: 'state.json'});

     await context.close();

    webContext =  await browser.newContext({storageState:'state.json'}); 

});

test.afterAll(async () => {
  await webContext.close();
});

test('client app end-to-end flow', async () => {

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    const productName = "iphone 13 pro";

    const pageTitle = await page.title();

    console.log(pageTitle);

    expect(pageTitle).toBe("Let's Shop");

    const products = page.locator("div.card-body");

    await products.filter({hasText:productName}).getByRole('button', {name:'Add To Cart'}).click();

    await page.locator("[routerlink='/dashboard/cart']").click();

    await expect(page.locator("div.cartSection h3").first()).toBeVisible();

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

    let dropDown = page.locator("section.ta-results");

    await dropDown.getByRole('button', { name: 'India' }).last().click();

    await page.getByText("Place Order ").click();

    await expect(page.locator("tbody h1")).toHaveText(" Thankyou for the order. ");

    const orderId = await page.locator("label.ng-star-inserted").textContent();

    const aorderID = orderId?.split("|")[1].trim();

    console.log(aorderID);

    await page.getByText(" Orders History Page ").click();

    await expect(page.locator("div.cartSection h3").first()).toBeVisible();

    let rows = page.locator("tbody tr");

    let rowsName = await page.locator("tbody tr th").allTextContents();

    await rows.filter({hasText: aorderID}).getByRole('button', {name:'View'}).click();

    expect(await page.locator("div.col-text").textContent()).toBe(aorderID);

});







