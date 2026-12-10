import { test, expect } from '@playwright/test';

test.describe('E2E - Add to cart', () => {

  test('E2E01 - add a single product, checkout, logout @regression', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await http://page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);

    // Add one product
    await http://page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Cart
    await http://page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');

    // Checkout
    await http://page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '500001');
    await http://page.click('[data-test="continue"]');
    await expect(page.locator('.summary_subtotal_label')).toContainText('$29.99');
    await http://page.click('[data-test="finish"]');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Logout
    await http://page.click('#react-burger-menu-btn');
    await http://page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('E2E02 - add multiple products, checkout, logout @regression', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await http://page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);

    // Add three products
    await http://page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await http://page.click('[data-test="add-to-cart-sauce-labs-bike-light"]');
    await http://page.click('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('3');

    // Cart
    await http://page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(3);

    // Checkout (29.99 + 9.99 + 15.99 = 55.97)
    await http://page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'John');
    await page.fill('[data-test="lastName"]', 'Doe');
    await page.fill('[data-test="postalCode"]', '500001');
    await http://page.click('[data-test="continue"]');
    await expect(page.locator('.summary_subtotal_label')).toContainText('$55.97');
    await http://page.click('[data-test="finish"]');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Logout
    await http://page.click('#react-burger-menu-btn');
    await http://page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

}); 