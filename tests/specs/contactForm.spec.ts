import { expect, test } from '../fixtures'

test.describe('Contact Form validation', () => {
  test('should dislay an error for required fields when the form is submitted empty', async ({
    contactPage,
  }) => {
    await contactPage.submit.click()

    for (const inputField of [
      contactPage.firstName,
      contactPage.lastName,
      contactPage.email,
      contactPage.message,
    ]) {
      await expect.soft(contactPage.errorFor(inputField)).toHaveText('This field is required')
    }
  })

  test('should display error upon invalid e-mail format', async ({
    page,
    contactPage,
    browserName,
  }) => {
    const invalidEmailMessage = {
      chromium: "Please include an '@' in the email address. 'not-an-email' is missing an '@'.",
      firefox: 'Please enter an email address.',
      webkit: 'Enter an email address',
    }
    await contactPage.email.fill('not-an-email')
    await contactPage.submit.click()
    // potential bug: the browser's own email validation blocks submit before the site check runs,
    // so the site "Invalid e-mail address" error never renders - that why the test asserts the browser's validation state instead
    await expect(page.locator('input[name="email_address"]:invalid')).toBeVisible()
    await expect(contactPage.email).toHaveJSProperty(
      'validationMessage',
      invalidEmailMessage[browserName],
    )
  })

  test('invalid phone number shows an error', async ({ contactPage }) => {
    await contactPage.phone.fill('abc')
    await contactPage.submit.click()
    await expect(contactPage.errorFor(contactPage.phone)).toHaveText('Invalid phone number')
  })
})
