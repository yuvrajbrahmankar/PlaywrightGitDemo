import BasePage from "./BasePage";

class LoginPage extends BasePage{
  constructor(page) {
    //this.page = page;
    super(page);
    // Locators live HERE, not in the test
    this.usernameInput = page.getByPlaceholder("Username");
    this.passwordInput = page.locator("#password");
    this.loginButton = page.getByRole("button", { name: "Login" });
  }

  async open() {
    await this.page.goto("/");
  }

  async login(username, password) {
    await this.fill(this.usernameInput, username); // 👈 reused, with wait built in
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  }


export default LoginPage;
