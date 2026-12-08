const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';
const TIMEOUT = 15000;

describe('Dynamic Controls', function () {
  let driver;

  // A brand-new browser + freshly loaded page for every test
  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get(URL);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Test 1: removes the checkbox', async function () {
    const checkbox = await driver.wait(
      until.elementLocated(By.css('#checkbox-example input[type="checkbox"]')),
      TIMEOUT
    );

    await driver.findElement(By.css('#checkbox-example button')).click();

    // Wait for the old checkbox element to be removed from the DOM
    await driver.wait(until.stalenessOf(checkbox), TIMEOUT);

    // Wait for the message and verify its text
    const message = await driver.wait(until.elementLocated(By.id('message')), TIMEOUT);
    await driver.wait(until.elementIsVisible(message), TIMEOUT);
    assert.strictEqual(await message.getText(), "It's gone!");

    // Checkbox is no longer on the page
    const checkboxes = await driver.findElements(
      By.css('#checkbox-example input[type="checkbox"]')
    );
    assert.strictEqual(checkboxes.length, 0, 'Checkbox should not be present');
  });

  it('Test 2: enables the text field', async function () {
    const input = await driver.wait(
      until.elementLocated(By.css('#input-example input[type="text"]')),
      TIMEOUT
    );

    // Initially disabled
    assert.strictEqual(await input.isEnabled(), false, 'Input should start disabled');

    await driver.findElement(By.css('#input-example button')).click();

    // Wait until the field is enabled
    await driver.wait(until.elementIsEnabled(input), TIMEOUT);

    const name = 'Sadman';
    await input.sendKeys(name);

    assert.strictEqual(await input.getAttribute('value'), name);

    const message = await driver.wait(until.elementLocated(By.id('message')), TIMEOUT);
    await driver.wait(until.elementIsVisible(message), TIMEOUT);
    assert.strictEqual(await message.getText(), "It's enabled!");
  });
});