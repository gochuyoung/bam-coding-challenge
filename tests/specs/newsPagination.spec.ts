import { expect, test } from '../fixtures'

test('should News & Insights page 2 should show a different set of articles', async ({
  newsPage,
  page,
}) => {
  await expect(newsPage.articles).toHaveCount(12)
  const page1 = await newsPage.articles.allTextContents()

  await newsPage.openPage(2)
  await expect(page).toHaveURL(/\/news-and-insights\?page=2$/)
  // URL updates before the list re-renders: wait for the new articles before reading them
  await expect(newsPage.articles).not.toHaveText(page1)
  await expect(newsPage.articles.first()).toBeVisible()
  const page2 = await newsPage.articles.allTextContents()
  expect(page2.filter((title) => page1.includes(title))).toEqual([])
})
