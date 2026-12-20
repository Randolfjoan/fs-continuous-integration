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

  test('health endpoint responds ok', async ({ request }) => {
    const response = await request.get('/health')
    expect(response.status()).toBe(200)
    expect(await response.text()).toBe('ok')
  })

  test('direct navigation to a pokemon page works', async ({ page }) => {
    await page.goto('/pokemon/ivysaur')
    await expect(page.getByRole('heading', { name: 'ivysaur' })).toBeVisible()
    await expect(page.getByText('chlorophyll')).toBeVisible()
  })
})
