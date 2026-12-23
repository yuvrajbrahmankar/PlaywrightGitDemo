import {test,expect} from "@playwright/test"
import LoginPage from "../pages/LoginPage"

// test("valid user log in" , async({ page })=>{
// await page.goto("https://www.saucedemo.com");
// await page.fill("#user-name", "standard_user"); // 2. type username
// await page.fill("#password", "secret_sauce"); // 3. type password
// await page.click("#login-button"); // 4. click login
// await expect(page.locator(".title")).toHaveText("Products"); // 5. verify
// });


test("valid user can log in", async ({ page }) => {
  const loginPage = new LoginPage(page); // 👈 build one object from the blueprint
  await loginPage.open(); // 👈 call its methods — reads like English
  await loginPage.login("standard_user", "secret_sauce");
  await expect(page.locator(".title")).toHaveText("Products");
});
