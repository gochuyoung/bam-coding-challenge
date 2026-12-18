import type { Locator, Page } from '@playwright/test'

export class NewsPage {
  readonly articles: Locator
  private readonly main: Locator

  constructor(private readonly page: Page) {
    this.main = page.getByRole('main')
    this.articles = this.main.getByRole('link', { name: /^Article Illustration/ })
  }

  async goto() {
    await this.page.goto('/news-and-insights')
  }

  // pagination numbers are plain divs, not buttons or links, so match them by text
  async openPage(number: number) {
    await this.main.getByText(String(number), { exact: true }).click()
  }
}
