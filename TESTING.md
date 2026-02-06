## EStructura de prueba

```
facturando/
├── __tests__/              # Pruebas unitarias y de componentes
│   ├── actions.test.ts     # Pruebas de lógica de Server Actions
│   └── LoginForm.test.tsx  # Pruebas del componente LoginForm
├── e2e/                    # Pruebas End-to-End
│   └── login.spec.ts       # Prueba E2E del flujo de login
├── __mocks__/              # Archivos mock para testing
│   └── fileMock.js         # Mock para assets estáticos
├── jest.config.ts          # Configuración de Jest
├── jest.setup.ts           # Archivo de setup de Jest
└── playwright.config.ts    # Configuración de Playwright
```

## Correr Pruebas

### Pruebas unitarias y de componentes (Jest)

```bash
# Ejecutar todas las pruebas unitarias
pnpm test

# Ejecutar pruebas en modo watch (para desarrollo)
pnpm test:watch
```

### Pruebas End-to-End (Playwright)

```bash
# Ejecutar pruebas E2E
pnpm test:e2e

# Ejecutar pruebas E2E con modo UI (interactivo)
pnpm test:e2e:ui
```