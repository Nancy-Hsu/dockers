<template>
  <div class="container py-3" style="max-width: 500px;">
    <h4 class="mb-3">
      <i class="bi" :class="isEdit ? 'bi-pencil-square' : 'bi-plus-circle'"></i>
      {{ isEdit ? "修改產品" : "新增產品" }}
    </h4>
    
    <!-- Alert -->
    <div v-if="store.alert" class="mb-2">
      <div
        :class="[
          'alert',
          store.alert.type === 'success' ? 'alert-success' : 'alert-danger',
        ]"
      >
        {{ store.alert.message }}
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="d-flex flex-column gap-3">
      <!-- 產品名稱 -->
      <div>
        <label class="form-label">產品名稱 <span class="text-danger">*</span></label>
        <input
          type="text"
          class="form-control"
          v-model="form.productName"
        />
        <div v-if="errors.productName" class="text-danger small">
          {{ errors.productName[0] }}
        </div>
      </div>

      <!-- 安全 ID -->
      <div>
        <label class="form-label">安全 ID <span class="text-danger">*</span></label>
        <input type="text" class="form-control" v-model="form.securityID" />
        <small class="form-text text-muted">格式: A12345678901</small>
        <div v-if="errors.securityID" class="text-danger small">
          {{ errors.securityID[0] }}
        </div>
      </div>

      <!-- 單價 -->
      <div>
        <label class="form-label">單價</label>
        <input
          type="number"
          step="0.01"
          class="form-control"
          v-model.number="form.unitPrice"
        />
        <div v-if="errors.unitPrice" class="text-danger small">
          {{ errors.unitPrice[0] }}
        </div>
      </div>

      <!-- 庫存量 -->
      <div>
        <label class="form-label">庫存量</label>
        <input
          type="number"
          class="form-control"
          v-model.number="form.unitsInStock"
        />
        <div v-if="errors.unitsInStock" class="text-danger small">
          {{ errors.unitsInStock[0] }}
        </div>
      </div>

      <!-- 訂購數量 -->
      <div>
        <label class="form-label">訂購數量</label>
        <input
          type="number"
          class="form-control"
          v-model.number="form.unitsOnOrder"
        />
        <div v-if="errors.unitsOnOrder" class="text-danger small">
          {{ errors.unitsOnOrder[0] }}
        </div>
      </div>

      <!-- 補貨點 -->
      <div>
        <label class="form-label">補貨點</label>
        <input
          type="number"
          class="form-control"
          v-model.number="form.reorderLevel"
        />
        <div v-if="errors.reorderLevel" class="text-danger small">
          {{ errors.reorderLevel[0] }}
        </div>
      </div>

      <!-- 停用 -->
      <div class="form-check">
        <input
          type="checkbox"
          class="form-check-input"
          id="discontinued"
          v-model="form.discontinued"
        />
        <label class="form-check-label" for="discontinued">
          停用此產品
        </label>
      </div>

      <!-- 按鈕 -->
      <div class="d-flex gap-2">
        <button type="submit" class="btn btn-primary flex-grow-1">
          <i class="bi bi-check-circle me-1"></i> {{ isEdit ? "更新" : "新增" }}
        </button>
        <RouterLink
          to="/products"
          class="btn btn-secondary flex-grow-1"
        >
          <i class="bi bi-x-circle me-1"></i> 取消
        </RouterLink>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from "vue";
import { useRoute, useRouter, RouterLink } from "vue-router";
import { useProductStore } from "../stores/productStore";
import { validateProduct } from "../schemas/productSchema";

const route = useRoute();
const router = useRouter();
const store = useProductStore();

const productId = computed(() => route.params.id);
const isEdit = computed(() => !!productId.value);

const form = reactive({
  productName: "",
  securityID: "",
  unitPrice: null,
  unitsInStock: null,
  unitsOnOrder: null,
  reorderLevel: null,
  discontinued: false,
});

const errors = reactive({});
/*  */
onMounted(async () => {
  if (isEdit.value) {
    const product = await store.fetchProductById(productId.value);
    if (product) {
      form.productName = product.productName || "";
      form.securityID = product.securityID || "";
      form.unitPrice = product.unitPrice || null;
      form.unitsInStock = product.unitsInStock ?? 0;
      form.unitsOnOrder = product.unitsOnOrder ?? 0;
      form.reorderLevel = product.reorderLevel ?? 0;
      form.discontinued = product.discontinued || false;
    }
  }
});

const handleSubmit = async () => {
  // 驗證表單
  const result = validateProduct(form, isEdit.value);
  
  if (!result.success) {
    Object.assign(errors, result.errors);
    return;
  }

  // 清除錯誤
  Object.keys(errors).forEach((key) => delete errors[key]);

  try {
    if (isEdit.value) {
      await store.updateProduct(productId.value, form);
    } else {
      await store.addProduct(form);
      // 清空表單
      form.productName = "";
      form.securityID = "";
      form.unitPrice = null;
      form.unitsInStock = 0;
      form.unitsOnOrder = 0;
      form.reorderLevel = 0;
      form.discontinued = false;
    }
    // 新增完成後導航回 ProductTable
    router.push("/products");
  } catch (error) {
    console.error("Submit error:", error);
  }
};
</script>
