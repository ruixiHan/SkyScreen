import { test, expect } from '@playwright/test'

test('页面标题显示正确', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/如意数据大屏|SkyScreen/)
})

test('核心指标卡片存在', async ({ page }) => {
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  const cards = page.locator('.metric-card')
  await expect(cards).toHaveCount(4, { timeout: 10000 })
})

test('图表容器存在', async ({ page }) => {
  await page.goto('/')
  const charts = page.locator('.chart-container')
  await expect(charts.first()).toBeVisible()
})

test('页面标题文本存在', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.screen-header__main-title')).toContainText('实时数据监控中心')
})
