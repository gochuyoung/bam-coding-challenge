import type { Locator, Page } from '@playwright/test'

export class HomePage {
  readonly aboutUs: Locator
  readonly leadership: Locator

  constructor(private readonly page: Page) {
    const header = page.getByRole('navigation', { name: 'Header' })
    this.aboutUs = header.getByRole('link', { name: 'About Us', exact: true })
    this.leadership = header.getByRole('link', { name: 'Leadership' })
  }

  async goto() {
    await this.page.goto('/')
  }

  async openContactUs() {
    await this.page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'Contact Us', exact: true })
      .click()
  }
}
