import type { Locator, Page } from '@playwright/test'

export class CareersPage {
  readonly selectedTab: Locator
  readonly panelHeading: Locator
  private readonly panel: Locator

  constructor(private readonly page: Page) {
    this.selectedTab = page.getByRole('tab', { selected: true })
    this.panel = page.getByRole('tabpanel')
    this.panelHeading = this.panel.getByRole('heading')
  }

  async goto() {
    await this.page.goto('/careers')
  }

  tab(name: string) {
    return this.page.getByRole('tab', { name, exact: true })
  }

  learnMoreLink(team: string) {
    return this.panel.getByRole('link', { name: `Learn more about ${team}` })
  }
}
