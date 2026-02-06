import { test, expect } from '@playwright/test';

test('login flow works', async ({ page }) => {
    await page.goto('/');

    // Expect title or heading
    await expect(page.getByText(/Bienvenido/i)).toBeVisible();

    // Fill login form
    await page.getByLabel(/Correo Electrónico/i).fill('admin@admin.com');
    await page.getByLabel(/Contraseña/i).fill('123456');

    // Submit
    await page.getByRole('button', { name: /Iniciar Sesión/i }).click();

    // Expect dashboard navigation to services page
    await expect(page).toHaveURL(/\/dashboard\/123/);

    // Should see the services page heading
    await expect(page.getByRole('heading', { name: 'Mis Servicios' })).toBeVisible();

    // Verify we can see service cards
    await expect(page.getByText('Tigo')).toBeVisible();
});
