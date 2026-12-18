import { test as base } from '@playwright/test'
import { ContactPage } from '../pages/contactPage'
import { HomePage } from '../pages/homePage'
import { CareersPage } from '../pages/careersPage'
import { NewsPage } from '../pages/newsPage'

export const test = base.extend<{
  homePage: HomePage
  contactPage: ContactPage
  careersPage: CareersPage
  newsPage: NewsPage
}>({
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
  careersPage: async ({ page }, use) => {
    const careersPage = new CareersPage(page)
    await careersPage.goto()
    await use(careersPage)
  },
  newsPage: async ({ page }, use) => {
    const newsPage = new NewsPage(page)
    await newsPage.goto()
    await use(newsPage)
  },
})

export { expect } from '@playwright/test'
