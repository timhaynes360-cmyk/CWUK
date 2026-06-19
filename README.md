To run the script simply run the following command from the PLAYWRIGHTTESTA folder containing the file structure:

npx playwright test ./tests/commercial-waste1.spec.ts

To see report use standard:

npx playwright show-report

//--------------------------------------------------------------------------------------------

#Test Selection & Reflection Questionnaire#

1) Approach.
Firstly I looked at both the product journeys and progressed through the steps until the summary page was located. Since no priority was given to either journey, I simply started on the first one - CWUK
I took the approach that I would complete the first happy path test, then expand that out to include additional tests for validating incomplete/errored journeys. The additional happy path flows would then be completed, followed by a review of any areas missed/needing more indepth testing.

2) The framework constructed was very basic - initially starting with a single file to get something together as I did not use Playwright at the last place. The plan was to move the locators out into a specific file, and then move the steps out into a separate file, so the test file is cleaner and more easily read with what is happening there. It was a further intention to add a data file giving the options to enter at each stage of the application, and the expected result in order to make the tests easier to update in the future. I added a slow down to the config file, to globally make the scripts run slower. I thought this was much better than adding lots of waits.
> commercial-waste1.spec.ts is the first draft
> commercial-waste2.spec.ts was not completed in time and was not successfully using the commercial-waste-quote-locators.json file.

3) The steps (identified in 2 above) were identified as keeping locators in the main file is poor for reuseability and if updates are needed to the journey.

4) With additional hours, I would have progressed through the path identified in 1 and 2 above. Specifically separating out the parts into separate files next. This would then quickly allow the additional tests to be created. Knowing I had more time to complete this, after initally checking the process flow through the apps, I would have started straigh away on the fuller framework option, splitting out locators and checks from the start.

5) Unfortunately I had issues getting the continue buttons to be identified by Playwright. This seemed to stem from a different in approach for handling the different steps in the quote process to what I was used to. One webpage vs. multiple webpages, for each step of the process. I feel branching locators out into a separate file was the best move. Given that I did not use Playwright at my last role, I am pleased with what I managed to get done in a couple of hours, on my own. 

6) There are lots of areas that need improvements, but I feel had the correct approach given it was a new system (to me) and there was nothing started that was to be updated. As mentioned in 5, I had an issue with Playwright identifing the Continue button, and spent too long trying to resolve this. In a team scenario there would have been others to ask or a previously dev'd approach to learn from. To progress and complete the happy path, I switched to sending a <return> character to the page - a valid test but not the one I would have preferred - instead of the mouse click on the continue button.

I'll discuss any of this in more detail when I meet you on Tuesday afternoon.

Thanks, Tim