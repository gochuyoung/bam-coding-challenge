import { test as base } from '@playwright/test'
import { ContactPage } from '../pages/contactPage'
import { HomePage } from '../pages/homePage'

export const test = base.extend<{ homePage: HomePage; contactPage: ContactPage }>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page)
    await homePage.goto()
    await use(homePage)
  },
  contactPage: async ({ page, homePage }, use) => {
    await homePage.openContactUs()
    await page.waitForURL('**/contact-us')
    await use(new ContactPage(page))
  },
})

export { expect } from '@playwright/test'
