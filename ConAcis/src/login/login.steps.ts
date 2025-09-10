import { Given, Then, When, World } from "@testing/cucumber-runner";
import { WelcomePage } from "./login.page.js";
import { SuccessPage } from "./loginSuccess.page.js";   
import { pageProvider } from "@testing/wdio-page-objects";
import { expect } from "chai";
import { User } from "../common/user.js";

export class WelcomeSteps {
    word: World;

    constructor(world: World) {
        this.word = world;
    }
    get welcomePage () {
        return pageProvider.wait(WelcomePage);
    }
    get successPage () {
        return pageProvider.wait(SuccessPage);
    }

    @Given(/^the user is on the login page$/)
    async inTheLoginPage() {
        await pageProvider.go(WelcomePage);
    }

    @When(/^the user logs with valid credentials$/)
    async logsWithValidCredentials() {
        let user: User = this.word.users.get();
        await (await this.welcomePage).login(user.password, user.username);
    }

    @Then(/^the user should see the success message$/)
    async shouldSeeSuccessMessage() {
        expect(await (await this.successPage).getSuccessMessage()).to.equal('You logged into a secure area!\n×');
    }

}
