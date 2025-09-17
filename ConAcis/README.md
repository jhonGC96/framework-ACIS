
# ConAcis

Este proyecto es un ejemplo de automatización **con ACIS**.

---

## 🛠️ Generador de proyectos ACIS (opcional)

Si deseas crear un **nuevo proyecto ACIS** desde cero, primero instala el generador globalmente:

```bash
npm i -g yo generator-acis
```

Para trabajar con este proyecto existente, solo necesitas seguir las instrucciones de instalación de dependencias.

---
## ⚙️ Requisitos

- [Node.js 20.10.0](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [WebdriverIO](https://webdriver.io/)
- Java 8 o superior (para uso de navegadores locales)

---


## 📦 Instalación

Ejecuta en esta carpeta:

```bash
npm install
```

---

## 🧪 Ejecución de Pruebas

```bash
npm t
```

---

## 📁 Estructura y convenciones

-----------------------

### 2. Code Structure

This project is scaffolded with some samples but of course feel free to modify, move, delete and add more code on top. There are some file conventions you should bear in mind when adding new code:

- **\*.page\*.ts** - Files are automatically loaded as PageObject classes.
- **\*.component\*.ts** - Files are automatically loaded as ComponentObject classes.
- **\*.co\*.ts** - Files are automatically loaded as ContainerObject classes.
- **\*.steps\*.ts** - Files are automatically loaded as Cucumber Step classes.
- **\*.hooks\*.ts** - Files are automatically loaded as Cucumber hooks.
- **\*.feature** - Files are automatically loaded as Gherkin files for Cucumber.


Para una explicación más completa sobre la estructura del código, revisa la documentación de **[page objects](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/e2e-js-framework/browse/packages/wdio-page-objects/README.md)** y nuestro **[Cucumber-runner](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/e2e-js-framework/browse/packages/cucumber-runner/README.md)**.  

---


---

## 📝 Notas

- No subas binarios ni resultados al repositorio.
- Consulta el README principal para más información general.

---

As from version v4, considering the [evolution of technologies](https://webdriver.io/blog/2021/07/28/sync-api-deprecation/) Acis underlies, the framework stops giving support to tests in sync mode. This means that the packages [wdio-sync](https://github.com/webdriverio/webdriverio/tree/v6.12.1/packages/wdio-sync) and [fibers](https://github.com/laverdet/node-fibers) are not included anymore, either as a part of the framework core or as dependencies available to the users.

Consequently, **[Acis v5](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/e2e-js-framework/browse/packages/acis-v5) and [Acis v6](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/e2e-js-framework/browse/packages/acis-v6) only work in async mode** by default, paving the way for the upcoming release of Acis v7 (WebdriverIO v7) and the use of NodeJs +v14.

**How is working in async mode?**

Starting from now, your Cucumber steps and page objects' async methods must be handled by promises, which means that something written until now like:

```ts
    import { PageObject, PageContext } from '@testing/wdio-page-objects';

    @PageContext({
      selector: '#secondWindowButton'
    })
    export class ToSecondWindowPage extends PageObject {
      openSecondWindow() {
        $('#secondWindowButton').click();
      }
    }
```  

It must be rewritten to something like the following:

```ts
    import { PageObject, PageContext } from '@testing/wdio-page-objects';

    @PageContext({
      selector: '#secondWindowButton'
    })
    export class ToSecondWindowPage extends PageObject {
      async openSecondWindow() {
        const $secondWindowButton = await $('#secondWindowButton');
    
        return $secondWindowButton.click();
      }
    }
```

> You can find more info about how to transition from sync to async mode in [this link](https://webdriver.io/docs/async-migration/).

> If you still have the need of using the sync-mode with Acis v5 or Acis v6, just target a version of the framework lower than v4.

---

#### 2.2 Migration To ESM [Breaking Change]

As from version v8, considering the [evolution of technologies](https://webdriver.io/blog/2022/12/01/webdriverio-v8-released/#commonjs-to-esm-transition) 
Acis underlies, the framework stops giving support to CommonJS. This means the source code must follow the [ESM conventions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules).

**How to migrate to ESM?**

You can follow [this guide](https://webdriver.io/docs/esm-migration/) to migrate your project to ESM.

-----------------------

### 3. How To Run Tests

To run tests there're several options at your disposal:

- Browsers available in your local machine (Chrome, Firefox, ie, etc.) via [SeleniumStandalone](https://github.com/webdriverio/webdriverio/tree/main/packages/wdio-selenium-standalone-service) or [ChromeDriver](https://github.com/SeleniumHQ/selenium/wiki/ChromeDriver) by default.
- [Galatea](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/galatea/browse) or [Sauce Labs](https://saucelabs.com/developers) as Cloud browser / mobile platform providers.
- Mobile emulators or real devices connected to your local machine by using [Appium](http://appium.io/docs/en/about-appium/intro/).  

---

#### 3.1 Local Browsers

You can execute tests from your local machine against Selenium Standalone or directly against Chromedriver.

---

__Selenium Standalone, the option by default__

By just running *'npm run test'* on your terminal, a Selenium server starts by default on localhost:4444 and the tests start to be executed against the browsers configured in the capability settings declared in your config files.

In order to execute tests against browsers, it's important to note that the drivers for such browsers must be available in your project. By default, Acis provides support for Chrome, Firefox, Edge and Safari, so in most cases you shouldn't need to do an extra effort to get them installed:

--

<u>Firefox, Microsoft Edge & Safari</u>

By default, drivers for the latest versions of Firefox, Microsoft Edge and Safari try to be downloaded. In case you need to execute tests against an older version, you can fix the version of the driver via environment variable:

- FIREFOX_VERSION
- EDGE_VERSION
- SAFARI_VERSION

```bash
    export FIREFOX_VERSION=0.33.0
    npm t
```  

--

<u>Google Chrome</u>

The driver used for Google Chrome will be by default the version detected in the operating system during the installation of the testing project with Acis.

Accordingly, each time a Google Chrome version is updated in your operating system, you need to run *'npm i'* in your testing project, so that drivers can be updated too.

In case you have more than one Chrome installation and need to force the download of the driver for that specific version, you can use the CHROME_VERSION environment variable in order to fix the version:

```bash
    export CHROME_VERSION=114.0.0
```

---

__Chromedriver__

If you just need to execute tests against Google Chrome, we offer the option of skipping Selenium Standalone server so that tests can be executed directly against a Chromedriver running on localhost:9515. For that you just need to follow these steps:

- add [chromedriver](https://www.npmjs.com/package/chromedriver) and [wdio-chromedriver-service](https://www.npmjs.com/package/wdio-chromedriver-service) dependencies to your package.json

- set the LAUNCH_CHROMEDRIVER environment variable to truthy:

```bash
    export LAUNCH_CHROMEDRIVER=true
    npm t
```  

---

#### 3.2 Remote Browsers / Mobile Platforms Providers

Acis integrates the option of running tests in remote browsers / mobile platforms with two providers: Galatea and Sauce Labs.

To configure a Jenkins' bot with the required credentials to establish connection with Galatea / Sauce Labs, you can open a request via **[Testing Servicedesk](https://globaldevtools.bbva.com/jira/servicedesk/customer/portal/15/group/38)**.

After you get the credentials, you have to set the environment variables in your Jenkins' bot or in your local machine, depending on where you want to run the tests.
- `GRID_USER`: The username provided to connect with Galatea / Sauce Labs.
- `GRID_PASS`: The apikey provided to connect with Galatea / Sauce Labs.
- `GRID_TUNNEL`: The value must be truthy when a tunnel is required to establish communication between Galatea / Sauce Labs and the server where the application under test is being launched. For example, when your environment is set up in a local server with no direct connection to internet.

--

__Galatea, the recommended option__

**[Galatea](https://globaldevtools.bbva.com/bitbucket/projects/BGTrepos/galatea/browse)** is a proxy server that has the responsibility of running tests' sessions on an array of different providers.

To configure Galatea as default grid provider, just assign the following environment variables when running your tests:
 - `GALATEA`: The value needs to be explicitly set to true so we can enable Galatea as our browsers' provider.

```sh
GALATEA=true GRID_USER=$GALATEA_USER GRID_PASS=$GALATEA_KEY npm run test:all
```

If your application lives in a local or proxied server you'll also need to assign the environment variable `GRID_TUNNEL=true` in order to grant permission [to open a tunnel](https://globaldevtools.bbva.com/bitbucket/projects/BGTrepos/galatea/browse/tunnel/client-js-launcher) between the server and the grid provider's.

If you're running tests against hybrid or native mobile applications, learn how your application packages are uploaded to the assigned provider's server by checking the **[galatea-app-repository-wdio-service](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/galatea/browse/app-repository/wdio-service)** documentation.  

--

__Sauce Labs__

Also, it's possible to run tests in remote browsers provided directly by [Sauce Labs](https://docs.saucelabs.com/overview/). In order to get it configured as default grid provider, just assign the following environment variables when running your tests:
- `SAUCELABS`: The value needs to be explicitly set to true so we can enable Galatea as our browsers' provider.

```sh
SAUCELABS=true GRID_USER=$SAUCELABS_USER GRID_PASS=$SAUCELABS_KEY npm run test:all
```

If your application lives in a local or proxied server you'll also need to set the environment variable `GRID_TUNNEL=true` to grant permission to establish connection between your server and Sauce Labs:

If you're running tests against hybrid or native mobile applications, learn how your application packages are uploaded to the assigned provider's server by checking the [wdio-sauce-extend-service](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repose2e-js-framework/browse/packages/wdio-sauce-extend-service) documentation.  

---

#### 3.3 Jenkins

This scaffold comes with a Jenkinsfile that allows us to execute tests in Jenkins via browsers / mobile platforms provider (Galatea by default). Check the Jenkinsfile to read instructions on how to get the pipeline working.

When executed in Jenkins, test results will be automatically uploaded to [TestManager](`https://globaldevtools.bbva.com/test-manager`). Please, check the log file of the Jenkins job for the specific report URL.  

---

#### 3.4 DataManager

In order to retrieve data successfully from [DataManager](https://globaldevtools.bbva.com/bitbucket/projects/BGT/repos/data-manager/browse):

- Assure you have an authentication token, that it's the combination of your [testing credentials](https://globaldevtools.bbva.com/testing), following the format **'username:password'** encoded in Base64:

```bash
    echo -n 'username:password' | openssl base64
```  

- Set the environment variable **DATAMANAGER_HEADERS** with the authentication token obtained:

```bash
    export DATAMANAGER_HEADERS='{"Authorization": `Basic XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX}`}'
```  

- Set the environment variable **DATAMANAGER_BASE_URL** with the DataManager url pointing to your namespace (*your_namespace* for example purposes):

```bash
    export DATAMANAGER_BASE_URL=https://datamanager.globaldevtools.bbva.com/data-manager-api/namespaces/your_namespace
```

---

#### 3.5 Executing tests under PROXY

If your testing environment (ex. Jenkins) depends on a corporate proxy, there're some extra steps necessary to follow in order to have connectivity between the tests and the internet.

In all circumstances, to execute tests with Acis successfully, the following environment variables are mandatory:

```sh
    HTTP_PROXY="http://proxy.cloud.local:8080"
    HTTPS_PROXY="http://proxy.cloud.local:8080"
    http_proxy="http://proxy.cloud.local:8080"
    https_proxy="http://proxy.cloud.local:8080"
    NO_PROXY="172.20.0.0/16,.jenkins,.internal,localhost,127.0.0.1,127.20.0.1,central-jenkins-cache.s3.eu-west-1.amazonaws.com,central-jenkins-cache.s3.amazonaws.com,.eu-west-1.amazonaws.com,jenkins.globaldevtools.bbva.com,artifactory.globaldevtools.bbva.com"
    no_proxy="172.20.0.0/16,.jenkins,.internal,localhost,127.0.0.1,127.20.0.1,central-jenkins-cache.s3.eu-west-1.amazonaws.com,central-jenkins-cache.s3.amazonaws.com,.eu-west-1.amazonaws.com,jenkins.globaldevtools.bbva.com,artifactory.globaldevtools.bbva.com"
```  

--

__WebdriverIO and Galatea__

To execute tests with Acis in Galatea under proxy, check that:

- the version of **@testing/galatea-client-js-launcher** (it comes with Acis by default) is **0.69.0** or greater.

--

__WebdriverIO and Sauce Labs__

By defining the environment variables commented above, it should be enough to run your tests with Acis in Sauce Labs under proxy. Just remember to set the GRID_TUNNEL environment variable to true when a tunnel between Sauce Labs and your application needs to be launched.

---

#### 3.6 Tests' Execution Commands

After cloning the repository in your local machine, there are several execution options available in the *package.json* file:

- `npm t`: shortcut for `npm run test:browser`
- `npm run test:browser`: It executes tests against desktop browsers. Configuration found in *config/browser.js*.
- `npm run test:android`: It executes tests against Android devices. Configuration found in *config/android.js*.
- `npm run test:android:real`: It executes tests against Android real devices. Configuration found in *config/android-real.js*.
- `npm run test:ios`: It executes tests against iOs devices. Configuration found in *config/ios.js*.
- `npm run test:ios:real`: It executes tests against iOs real devices. Configuration found in *config/android.js*.
- `npm run test:all`: It executes tests against browser and emulated devices. Configuration found in *config/all.js*.
- `npm run test:all:real`: It executes tests against real devices. Configuration found in *config/all-real.js*.  

---

#### 3.8 Some Examples

Here some examples of executions:

- **On your desktop browsers**: `npm t`
- **Specific spec on desktop browsers**: `npm t -- --spec src/products/products.feature:4`
- **Specific tags on desktop browsers**: `npm t -- --cucumberOpts.tags '(not @failing)'`
- **Running on Galatea**: `GALATEA=true GRID_USER=my_user GRID_PASS=KEY npm t`
- **Running on a local Android emulator**: `npm run test:android`
- **Running on a local Android emulator a specific spec**: `npm run test:android -- --spec src/products/products.feature:4`

When tests are being executed, browsers start jumping on your screen. Please, do not interfere with them while the tests are running. You can stop the tests anytime by pressing `CTRL+C`.

> **Tip**: If you're on a Windows computer some of these commands (those starting with env variables) may not be compatible if you don't use a bash terminal emulator. You can prepend those command with `npx cross-env ` for them to work.  

---

### 4. Under the hood

Tests developed are powered by:
- [webdriverio](https://webdriver.io/), a browser driver based in Selenium.
- [CucumberJS](https://github.com/cucumber/cucumber-js) a test-runner that allows us to write tests in Gherkin and step development.
- [Chai](https://www.chaijs.com/) for assertions.
- [Typescript](https://www.typescriptlang.org/), a typed programming language on top of Javascript developed by Microsoft that you may want to include in your projects(or not).
- ... a lot of love by [Global Testing Team](mailto:testing.global.group@bbva.com)  

---

Did this documentation fulfilled your expectations? If you miss something, [let us know](mailto:testing.global.group@bbva.com)!
