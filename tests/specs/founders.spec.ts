import { expect, test } from '../fixtures'

test('should display Founders section', async ({ page, homePage }) => {
  const founders = ['Dmitry Balyasny', 'Scott Schroeder', "Taylor O'Malley"]

  await expect(page).toHaveTitle('Balyasny Asset Management')
  await homePage.aboutUs.hover()
  await homePage.leadership.click()
  await expect(page).toHaveURL(/\/about-us\/leadership$/)
  for (const name of founders) {
    await expect.soft(page.getByText(name, { exact: true })).toBeVisible()
  }
})
