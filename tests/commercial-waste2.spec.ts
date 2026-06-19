import {test, expect} from '@playwright/test';
import * as cwqloc from '../locators/commercial-waste-quote-locators.json';

test('page has title', async ({ page }) => {
    await page.goto('https://commercialexperts.com/uk/commercial-waste/Apply');

    // Expect a title to contain provided string.
    await expect(page).toHaveTitle(/Compare Commercial Waste Deals/);
    await expect(page).toHaveTitle(/Commercial Experts UK/);

   // await expect(page.locator(cwqloc.Step1InitialText.locator)).toBeVisible();
    await expect(page.locator(JSON.parse(cwqloc.Step1InputGeneralButton.locator))).toBeVisible();
    await expect(page.locator(cwqloc.Step1InputDryRecyclingButton.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step1InputFoodWasteButton.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step1InputHazardousButton.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step1InputClinicalButton.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step1InputOtherMultipleButton.locator)).toBeVisible();      

    await page.locator(cwqloc.Step1InputGeneralButton.locator).click();

    await expect(page.locator(cwqloc.Step2InitialText.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step2InputOngoing.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step2InputOneOff.locator)).toBeVisible();   

    await page.locator(cwqloc.Step2InputOngoing.locator).click();
    
    await expect(page.locator(cwqloc.Step3InitialText.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step3InputBusiness.locator)).toBeVisible();
    await expect(page.locator(cwqloc.Step3InputResidential.locator)).toBeVisible();  

    await page.locator(cwqloc.Step3InputBusiness.locator).click();

    await expect(page.locator(cwqloc.Step4InitialText.locator)).toBeVisible();
    await page.locator(cwqloc.Step4CompanyNameInput.locator).fill('Teflon Tins by Tim');
    //await page.locator(cwqloc.Step4ContinueButton.locator).click();
    await page.keyboard.press('Enter');
    
    await expect(page.locator(cwqloc.Step5InitialText.locator)).toBeVisible();
    await page.locator(cwqloc.Step5CompanyPostcodeInput.locator).fill('M1 1AA');
    await page.keyboard.press('Enter');

    await expect(page.locator(cwqloc.Step6InitialText.locator)).toBeVisible();
    await page.locator(cwqloc.Step6FullNameInput.locator).fill('Tony Tiger');
    await page.keyboard.press('Enter');

    await expect(page.locator(cwqloc.Step7InitialText.locator)).toBeVisible();
    await page.locator(cwqloc.Step7EmailInput.locator).fill('tony.tiger@example.com');
    await page.keyboard.press('Enter');

    await expect(page.locator(cwqloc.Step8InitialText.locator)).toBeVisible();
    await page.locator(cwqloc.Step8PhoneInput.locator).fill('07123 123123');
    await page.keyboard.press('Enter');

    await expect(page.locator(cwqloc.Step9InitialText.locator)).toBeVisible();
    // successfully on summary page

});
