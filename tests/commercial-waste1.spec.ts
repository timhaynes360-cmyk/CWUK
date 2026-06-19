import {test, expect} from '@playwright/test';

test('Happy Path 1', async ({ page }) => {
    await page.goto('https://commercialexperts.com/uk/commercial-waste/Apply');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Compare Commercial Waste Deals/);
    await expect(page).toHaveTitle(/Commercial Experts UK/);

    const Step1InitialText = page.getByText(' What type of waste do you need to dispose of? ');
    const Step1InputGeneralButton = page.getByRole('button', { name: 'General'});
    const Step1InputDryRecyclingButton = page.getByRole('button', { name: 'Dry Recycling'});
    const Step1InputFoodWasteButton = page.getByRole('button', { name: 'Food Waste'});
    const Step1InputHazardousButton = page.getByRole('button', { name: 'Hazardous'});
    const Step1InputClinicalButton = page.getByRole('button', { name: 'Clinical'});
    const Step1InputOtherMultipleButton = page.getByRole('button', { name: 'Other / Multiple'});

    await expect(Step1InitialText).toBeVisible();
    await expect(Step1InputGeneralButton).toBeVisible();
    await expect(Step1InputDryRecyclingButton).toBeVisible();
    await expect(Step1InputFoodWasteButton).toBeVisible();
    await expect(Step1InputHazardousButton).toBeVisible();
    await expect(Step1InputClinicalButton).toBeVisible();
    await expect(Step1InputOtherMultipleButton).toBeVisible();      

    await Step1InputGeneralButton.click();

    const Step2InitialText = page.getByText(' What waste collection do you require? ');
    const Step2InputOngoing = page.getByRole('button', { name: 'Ongoing Waste Collection'});
    const Step2InputOneOff = page.getByRole('button', { name: 'One Off Clearance'});

    await expect(Step2InitialText).toBeVisible();
    await expect(Step2InputOngoing).toBeVisible();
    await expect(Step2InputOneOff).toBeVisible();   

    await Step2InputOngoing.click();

    const Step3InitialText = page.getByText(' What type of customer are you? ');
    const Step3InputBusiness = page.getByRole('button', { name: 'Business'});   
    const Step3InputResidential = page.getByRole('button', { name: 'Residential'});
    
    await expect(Step3InitialText).toBeVisible();
    await expect(Step3InputBusiness).toBeVisible();
    await expect(Step3InputResidential).toBeVisible();  

    await Step3InputBusiness.click();

    const Step4InitialText = page.getByText(' What is the name of your company? ');
    const Step4SubText = page.getByText(' Please enter the name (or trading name) of your business. ');
    const Step4CompanyNameInput = page.locator('xpath=//*[@id="companyName0"]');
    const Step4ContinueButton = page.locator('xpath=/html/body/div[2]/div[4]/div[4]/div[2]/form/div[1]/div[5]/button');
    //const Step4ContinueButton = page.locator('button:near(:text("Continue"),120)');
    //role('button', { Class:"formButton pulse"}); //, { name: 'Continue'});
    //const Step4ContinueButton = page.locator('xpath=/html/body/div[2]/div[4]/div[4]/div[2]/form/div[1]/div[5]/button');
    await Step4CompanyNameInput.fill('Teflon Tins by Tim');
    //await Step4ContinueButton.click();
    await page.keyboard.press('Enter');
    
    const Step5InitialText = page.getByText('5. What is your company\'s postcode? ');
    const Step5SubText = page.getByText(' We use your postcode to locate the best deals, within your local area. ');  
    const step5CompanyPostcodeInput = page.locator('xpath=//*[@id="companyPostcode0"]');
    await step5CompanyPostcodeInput.fill('M1 1AA');
    await page.keyboard.press('Enter');

    const Step6InitialText = page.getByText('6. What is your full name? ');
    const Step6SubText = page.getByText(' Please enter your forename and surname. ');
    const Step6FullNameInput = page.locator('xpath=//*[@id="fullName0"]');
    await Step6FullNameInput.fill('Tony Tiger');
    await page.keyboard.press('Enter');

    const Step7InitialText = page.getByText('7. What is your email address? ');
    const Step7SubText = page.getByText(' Enter your email address below. ');
    const Step7EmailInput = page.locator('xpath=//*[@id="email0"]');
    await Step7EmailInput.fill('tony.tiger@example.com');
    await page.keyboard.press('Enter');

    const Step8InitialText = page.getByText('8. And finally, what is your number? ');
    const Step8SubText = page.getByText(' Sometimes we need more information for your quote. No pressure. No obligation. ');
    const Step8PhoneInput = page.locator('xpath=//*[@id="telephone10"]');
    await Step8PhoneInput.fill('07736034452');
    await page.keyboard.press('Enter');

    await page.waitForTimeout(2000); // Wait for 2 second to ensure the next step is loaded
    const Step9InitialText = page.getByText('Your Summary');
    
   await expect(Step9InitialText).toBeVisible();

});
    