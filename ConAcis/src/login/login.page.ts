import {Page, PageContext} from "@testing/wdio-page-objects";


@PageContext({
    path: '/login',
    wrapper: `#content`,
})
export class WelcomePage extends Page {

   private get usernameInput() {
         return $('#username');

}

   private get passwordInput() {
         return $('#password');

}

   async login(password: string, username: string) {
       await (await this.usernameInput).setValue(username);
       await (await this.passwordInput).setValue(password);
       await (await $('button[type=submit]')).click();
   }

}
