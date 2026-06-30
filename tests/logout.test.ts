import {test,expect} from "../fixtures/baseFixture";
import loginData from "../test-data/loginData.json";

test.describe("Logout Group",()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        ) 
    });
    test("Logout test",async({dashboardPage,loginPage})=>{
        await dashboardPage.dologout();
        await expect(loginPage.loginTitle).toBeVisible();
    });
})