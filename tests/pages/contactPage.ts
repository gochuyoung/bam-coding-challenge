import type { Locator, Page } from '@playwright/test'

export class ContactPage {
  readonly firstName: Locator
  readonly lastName: Locator
  readonly email: Locator
  readonly company: Locator
  readonly phone: Locator
  readonly message: Locator
  readonly submit: Locator

  constructor(page: Page) {
    this.firstName = page.getByLabel('First Name')
    this.lastName = page.getByLabel('Last Name')
    this.email = page.getByLabel('E-mail Address')
    this.company = page.getByLabel('Company/School Name')
    this.phone = page.getByLabel('Phone Number')
    this.message = page.getByLabel('Your Message')
    this.submit = page.getByRole('button', { name: 'Submit' })
  }

  errorFor(field: Locator) {
    return field.locator('xpath=..').locator('p')
  }
}
