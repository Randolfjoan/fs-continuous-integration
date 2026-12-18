const { test, describe, expect } = require('@playwright/test')

describe('Pokedex', () => {
  test('front page can be opened', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('ivysaur')).toBeVisible()
    await expect(page.getByText('pokémon and Pokémon character names are trademarks of nintendo')).toBeVisible()
  })

  test('one can navigate to the page of a particular pokemon', async ({ page }) => {
    await page.goto('/')
    await page.getByText('ivysaur').click()
    await expect(page.getByText('chlorophyll')).toBeVisible()
  })
})
