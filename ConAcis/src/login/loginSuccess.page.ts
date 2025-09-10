import {Page, PageContext} from "@testing/wdio-page-objects";


@PageContext({
    path: '/secure',
    wrapper: `.row`,
})
export class SuccessPage extends Page {

    private get successMessage() {
        return $('#flash');
    }

   async getSuccessMessage() {
        await (await this.successMessage).waitForDisplayed();
       return (await this.successMessage).getText();
   }

}
