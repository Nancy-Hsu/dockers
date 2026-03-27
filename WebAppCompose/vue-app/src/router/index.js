// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import DataTablePro from "../components/DataTablePro.vue";
import ZodForm from "../components/ZodForm.vue";
import ProductTable from "../components/ProductTable.vue";
import ProductForm from "../components/ProductForm.vue";
import ProductOrdersView from "../components/ProductOrdersView.vue";

const routes = [
  { path: "/", redirect: "/products" },
  { path: "/table", component: DataTablePro },
  { path: "/form", component: ZodForm },
  { path: "/products", component: ProductTable },
  { path: "/products/create", component: ProductForm },
  { path: "/products/:id", component: ProductForm },
  { path: "/orders", component: ProductOrdersView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

