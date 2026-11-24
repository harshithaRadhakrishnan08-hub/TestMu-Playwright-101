import { expect } from "@playwright/test";

import test from '../lambdatest-setup';

import { testInput } from '../test-input/input.json';

const message = "Welcome to TestMu AI";

test('test scenario 1', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.getByText('Simple Form Demo').click();

    //web-first assertion to verify the navigation
    await expect(page).toHaveURL('https://www.testmuai.com/selenium-playground/simple-form-demo/');
    //assert value - partial match 
    expect(page.url()).toContain('simple-form-demo');

    await page.getByPlaceholder('Please enter your Message').fill(message);
    await page.getByRole('button', { name: 'Get Checked Value' }).click();

    //assert the message
    await expect(page.locator('#message')).toHaveText(message);
});

test('test scenario 2', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.getByText('Drag & Drop Sliders').click();
    const slider = page.locator('#slider3').getByRole('slider');
    await slider.focus();
    for (let i = 0; i < 80; i++) {
        await page.keyboard.press('ArrowRight');
    }
    expect(await page.locator('#rangeSuccess')).toHaveText("95");
});

test('test scenario 3', async ({ page }) => {
    await page.goto('https://www.testmuai.com/selenium-playground/');
    const nameInput = page.getByRole('textbox', { name: 'Name' });
    await page.getByText('Input Form Submit').click();
    await page.getByRole('button', { name: 'Submit' }).click();
    const msg = await nameInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    expect(msg).toContain('Please fill out this field.');
    await page.getByRole('textbox', { name: 'Name' }).fill(testInput.Name);
    await page.getByRole('textbox', { name: 'email' }).fill(testInput.Email);
    await page.getByRole('textbox', { name: 'password' }).fill(testInput.Password);
    await page.getByRole('textbox', { name: 'company' }).fill(testInput.Company);
    await page.getByRole('textbox', { name: 'website' }).fill(testInput.Website);
    await page.locator('[name="country"]').selectOption(testInput.Country);
    await page.getByRole('textbox', { name: 'City', exact: true }).fill(testInput.City);
    await page.locator('#inputAddress1').fill(testInput.Address1);
    await page.locator('#inputAddress2').fill(testInput.Address2);
    await page.locator('#inputState').fill(testInput.State);
    await page.getByRole('textbox', { name: 'zip' }).fill(testInput.Zip);
    await page.getByRole('button', { name: 'Submit' }).click();
    let message=await page.locator('.success-msg').innerText();
    expect(message).toContain('Thanks for contacting us, we will get back to you shortly.');

});