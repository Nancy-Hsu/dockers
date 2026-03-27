<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-3">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">產品管理系統 (VUE+Bootstrap)</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <RouterLink to="/products" class="nav-link">產品管理</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/table" class="nav-link">DataTablePro</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/form" class="nav-link">ZodForm</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink to="/orders" class="nav-link">訂單統計</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <div class="container">
      <RouterView />
    </div>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from "vue-router";
</script>