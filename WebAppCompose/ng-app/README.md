# NgApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## 完整專案結構

ng-app/src/app/
├── app.ts                          ← App shell (navbar + router-outlet)
├── app.html                        ← Navbar template
├── app.routes.ts                   ← 路由 (lazy loadComponent)
├── app.config.ts                   ← provideRouter + provideHttpClient
│
├── services/
│   ├── product.service.ts          ← Vue productStore
│   ├── product-orders.service.ts   ← Vue productOrdersStore
│   ├── user.service.ts             ← Vue userStore
│   └── zod-form.service.ts         ← Vue formStore
│
├── schemas/
│   └── product-schema.ts           ← Vue productSchema.js (Zod)
│
└── components/
    ├── product-table/
    │   ├── product-table.component.ts      ← ProductTable.vue (tab 容器)
    │   ├── product-table-tab.component.ts  ← 產品列表 tab
    │   └── product-orders-tab.component.ts ← 訂單統計 tab
    ├── product-form/
    │   └── product-form.component.ts       ← ProductForm.vue
    ├── data-table-pro/
    │   └── data-table-pro.component.ts     ← DataTablePro.vue
    ├── zod-form/
    │   └── zod-form.component.ts           ← ZodForm.vue
    └── product-orders/
        └── product-orders.component.ts     ← ProductOrdersView.vue
