# Facturando - Portal de Pagos

Solución de facturación moderna desarrollada para la prueba técnica, enfocada en una experiencia de usuario, fluida y eficiente.

## Características

-   **Dashboard de Clientes:** Consulta de facturas simple ingresando el codigo del cliente.
-   **Gestión de Estados:** Visualización clara de facturas pendientes y pagadas.
-   **Pagos en Tiempo Real:** Simulación de pagos con actualizaciones optimistas de la interfaz.
-   **Totalmente Responsivo:** Adaptable a dispositivos móviles y de escritorio.

## Stack Tecnológico

-   **Framework:** Next.js 16+(App Router) React 19 
-   **Lenguaje:** TypeScript
-   **Estilos:** Tailwind CSS 4
-   **Iconos:** SVG Nativos y archivos svg
-   **Fuentes:** Inter (Google Fonts)

## Instalación

```bash
pnpm install
# o con npm
npm install
# o con yarn
yarn install
```
-   **Nota:** Para el desarrollo del proyecto se utilizp pnpm

2.  **Iniciar servidor de desarrollo:**
    ```bash
    npm run dev
    
3.  **Probar la aplicación:**
    -   Abre `http://localhost:3000` en tu navegador.
    -   Ingresa uno de los siguientes usuarios de prueba:
        **usuario 1**
        -   `admin@admin.com` (Marcos Berrios - Tiene facturas pendientes y pagadas)
        -   `123456`
        -   `123` (codigo de cliente para pagar facturas)
        **usuario 2**
        -   `admin2@admin.com` (Marcos Alejandro Pancata - Solo tiene una factura pendiente)
        -   `123456`
        -   `9933` (codigo de cliente para pagar facturas)
4.  **Flujo de Pago:**
    -   Identifica una factura con estado "Pendiente".
    -   Click en "Pagar".
    -   Confirma la operación en el modal.
    -   Observa la actualización instantánea del estado.

- Desarrollado por Marcos Alejandro Berrios Pancata .
