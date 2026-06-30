import {test,expect} from "../fixtures/baseFixture";
import loginData from "../test-data/loginData.json";

test.describe("Dashboard group",()=>{
    test.beforeEach(async({loginPage})=>{
        await loginPage.navigate();
        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        )
    });

    test("Verify the quick launch",async({dashboardPage})=>{
        await expect(dashboardPage.quickLaunch).toBeVisible();
        await expect(dashboardPage.timeAtWorkCard).toBeVisible();
        

    });
  

    test.afterEach(async({dashboardPage})=>{
       await dashboardPage.dologout();
    })
})