const { test, expect, _electron: electron } = require('@playwright/test');

test('End-to-end user workflow', async () => {
    const electronApp = await electron.launch({ args: ['.'] });
    const window = await electronApp.firstWindow();

    const taskText = 'My new E2E test task';

    await window.fill('input', taskText);
    await window.click('button');

    const todoItem = window.locator('text=' + taskText);
    await expect(todoItem).toBeVisible();

    await window.locator('input[type="checkbox"]').first().click();

    await window.locator('button:has-text("Delete")').first().click();

    await electronApp.close();
});