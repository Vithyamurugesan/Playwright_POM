import {Page,Locator} from "@playwright/test";

export class DashboardPage{
    readonly page:Page;
    readonly dashboardTitle:Locator;
    readonly quickLaunch:Locator;
    readonly timeAtWorkCard:Locator;
    readonly profilelink:Locator;
    readonly logout:Locator;
    
    constructor(page:Page){
        this.page=page;
        this.dashboardTitle=page.locator('h6');
        this.quickLaunch=page.getByText('Quick Launch');
        this.timeAtWorkCard=page.getByText('Time at work');
        this.profilelink = page.locator(".oxd-userdropdown-tab");
        this.logout = page.getByRole('menuitem', { name: 'Logout' });
    }

    async getDashboardTitle(){
        return await this.dashboardTitle.textContent();
    }

    async dologout(){
        await this.profilelink.click();
        await this.logout.click();
    }
}