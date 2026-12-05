import { test, expect, BrowserContext} from '@playwright/test';

test('booking', async ({page})=>{

await page.goto("https://www.makemytrip.com/flights/?cmp=SEM|M|DF|B|Brand|B_M_Makemytrip_Search_Exact|Brand_Top_5_Exact|Expanded|&s_kwcid=AL!1631!3!!e!!o!!makemytrip%5C%5C&ef_id=:G:s");

await page.locator("div.tp-dt-header-icon").last().click();
await page.waitForLoadState("load");
await page.locator("#fromCity").click();

await page.locator("input[placeholder='From']").pressSequentially("mum");

const list = page.locator("div.revampedSearchSuggestionMain");

console.log(await page.locator("div.revampedSearchSuggestionMain").textContent());
await page.locator("div.revampedSearchSuggestionMain").filter({hasText:'BOM'}).first().click();

});