<template>
  <div class="container py-3" style="max-width: 400px;">
    <h4 class="mb-3">Zod 驗證表單</h4>
    <form @submit.prevent="store.submit" class="d-flex flex-column gap-3">
      <!-- 姓名 -->
      <div>
        <label class="form-label">姓名</label>
        <input
          type="text"
          class="form-control"
          v-model="store.formData.name"
        />
        <div v-if="store.errors.name" class="text-danger small">
          {{ store.errors.name[0] }}
        </div>
      </div>

      <!-- 年齡 -->
      <div>
        <label class="form-label">年齡</label>
        <input
          type="number"
          class="form-control"
          v-model.number="store.formData.age"
        />
        <div v-if="store.errors.age" class="text-danger small">
          {{ store.errors.age[0] }}
        </div>
      </div>

      <!-- 送出 -->
      <button type="submit" class="btn btn-primary">
        <i class="bi bi-check-circle me-1"></i> 送出
      </button>
    </form>
  </div>
</template>

<script setup>
import { useFormStore } from "../stores/formStore";

const store = useFormStore();
</script>
