import {Before} from "@cucumber/cucumber";

Before(async () => {
    if(!browser.isMobile) {
        //Some incompatibilities with remote and local executions with W3C mode
        try {
            await browser.setWindowRect(10,10,400,800);
        } catch(_) {
            await browser.setWindowSize(400,800);
            if(browser.isChromium) {
                //Rendering issue with Chrome
                await browser.setWindowPosition(10,10);
            }
        }
    }
});
