import { expect, test } from '../fixtures'

const teams = [
  {
    name: 'Investment',
    heading:
      'Our Investment Teams identify differentiated ideas that yield results for our investors.',
    path: '/how-we-work/investment',
  },
  {
    name: 'Risk',
    heading: 'Our Risk Teams apply experience and rigor to manage risk proactively.',
    path: '/how-we-work/risk',
  },
  {
    name: 'Technology',
    heading: 'Our Technology Teams build systems with efficiency and scale.',
    path: '/how-we-work/technology',
  },
  {
    name: 'Business Infrastructure',
    heading: 'Our Business Infrastructure Teams enable the pursuit of performance.',
    path: '/how-we-work/business-infrastructure',
  },
]

test('should each Careers tab shows its own panel and team link', async ({ careersPage }) => {
  for (const team of teams) {
    await careersPage.tab(team.name).click()
    await expect(careersPage.selectedTab).toHaveText(team.name)
    await expect(careersPage.panelHeading).toHaveText(team.heading)
    await expect(careersPage.learnMoreLink(team.name)).toHaveAttribute('href', team.path)
  }
})
