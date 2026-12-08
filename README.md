# Selenium Dynamic Controls Tests

Automated tests (Selenium WebDriver + Mocha, JavaScript) for
https://the-internet.herokuapp.com/dynamic_controls

## Tests
1. **Remove the checkbox**: clicks Remove, verifies "It's gone!" appears and the checkbox is no longer on the page.
2. **Enable the text field**: verifies the field is disabled, clicks Enable, waits until it's enabled, types a name, verifies the value and the "It's enabled!" message.

Both tests use explicit waits (no `driver.sleep()`) and each runs on a freshly opened page.

## Setup
Requires Node.js and Google Chrome.

```bash
npm install
npm test
```

## Test results

![Tests passing](screenshot.png)