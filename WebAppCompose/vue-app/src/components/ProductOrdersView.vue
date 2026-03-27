<template>
  <div class="container-fluid py-3">
    <h4 class="mb-3">
      <i class="bi bi-graph-up me-2"></i>訂單統計
    </h4>

    <!-- Alert -->
    <div v-if="store.alert" class="mb-2">
      <div
        :class="[
          'alert',
          store.alert.type === 'success'
            ? 'alert-success'
            : 'alert-danger',
        ]"
      >
        {{ store.alert.message }}
      </div>
    </div>

    <!-- 搜尋 + 篩選 + 排序 -->
    <div class="row mb-3">
      <div class="col-md-3">
        <input
          v-model="store.search"
          type="text"
          class="form-control form-control-sm"
          placeholder="搜尋產品名稱"
        />
      </div>

      <!-- 多選分類 -->
      <div class="col-md-4">
        <label class="form-label small">分類（可多選）</label>
        <div class="d-flex gap-2 flex-wrap">
          <div v-for="cat in store.categories" :key="cat" class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              :id="`cat-${cat}`"
              :checked="store.selectedCategories.includes(cat)"
              @change="store.toggleCategory(cat)"
            />
            <label class="form-check-label" :for="`cat-${cat}`">
              {{ cat }}
            </label>
          </div>
        </div>
      </div>

      <!-- 日期篩選 -->
      <div class="col-md-2">
        <input
          v-model="store.startDate"
          type="date"
          class="form-control form-control-sm"
        />
      </div>
      <div class="col-md-2">
        <input
          v-model="store.endDate"
          type="date"
          class="form-control form-control-sm"
        />
      </div>
    </div>

    <div class="row mb-3">
      <!-- 排序欄位 -->
      <div class="col-md-2">
        <select
          v-model="store.sortField"
          class="form-select form-select-sm"
        >
          <option value="total">訂單總金額</option>
          <option value="name">產品名稱</option>
          <option value="category">分類</option>
        </select>
      </div>

      <!-- 排序方向 -->
      <div class="col-md-2">
        <select
          v-model="store.sortOrder"
          class="form-select form-select-sm"
        >
          <option value="desc">大 → 小</option>
          <option value="asc">小 → 大</option>
        </select>
      </div>

      <!-- 訂單筆數排序 -->
      <div class="col-md-2">
        <select
          v-model="store.sortByOrderCount"
          class="form-select form-select-sm"
        >
          <option value="none">不排序</option>
          <option value="desc">多 → 少</option>
          <option value="asc">少 → 多</option>
        </select>
      </div>

      <!-- 展開/收合全部 -->
      <div class="col-md-2">
        <button
          class="btn btn-sm"
          :class="
            store.expandedAll ? 'btn-secondary' : 'btn-primary'
          "
          @click="store.toggleExpandAll()"
        >
          {{ store.expandedAll ? "收合全部" : "展開全部" }}
        </button>
      </div>

      <!-- 訂單總金額 -->
      <div class="col-md-2">
        <span class="text-success fw-bold">
          總金額：${{ store.grandTotal.toFixed(2) }}
        </span>
      </div>
    </div>

    <!-- 訂單列表（Accordion） -->
    <div class="accordion" id="ordersAccordion">
      <div
        v-for="(item, index) in store.filteredOrders"
        :key="index"
        class="accordion-item"
      >
        <h2 class="accordion-header">
          <button
            class="accordion-button"
            :class="{
              collapsed:
                !store.expandedAll &&
                store.expanded !== index,
            }"
            type="button"
            @click="store.toggleExpanded(index)"
          >
            <span class="badge bg-primary me-2">
              {{ item.orders?.length ?? 0 }}
            </span>
            <strong>{{ item.productName ?? "N/A" }}</strong>
            <span class="ms-3 text-muted small">
              供應商：{{ item.supplier ?? "N/A" }} | 分類：{{
                item.category ?? "N/A"
              }} | 單價：{{ item.unitPrice ?? "N/A" }}
            </span>
            <span class="ms-auto text-primary fw-bold">
              本產品訂單總金額：${{
                store.getProductTotal(item).toFixed(2)
              }}
            </span>
          </button>
        </h2>
        <div
          class="accordion-collapse collapse"
          :class="{
            show:
              store.expandedAll ||
              store.expanded === index,
          }"
        >
          <div class="accordion-body">
            <h6 class="mb-2">訂單明細</h6>
            <div class="table-responsive">
              <table class="table table-sm table-bordered">
                <thead class="table-light">
                  <tr>
                    <th>訂單編號</th>
                    <th>訂單日期</th>
                    <th>數量</th>
                    <th>單價</th>
                    <th>折扣</th>
                    <th>小計</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(order, idx) in item.orders" :key="idx">
                    <td>{{ order.orderID }}</td>
                    <td>{{ store.formatDate(order.orderDate) }}</td>
                    <td>{{ order.quantity }}</td>
                    <td>{{ order.unitPrice }}</td>
                    <td>{{ (order.discount * 100).toFixed(0) }}%</td>
                    <td>
                      {{
                        (
                          order.quantity *
                          order.unitPrice *
                          (1 - order.discount)
                        ).toFixed(2)
                      }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue";
import { useProductOrdersStore } from "../stores/productOrdersStore";

const store = useProductOrdersStore();
const loading = ref(true);

onMounted(async () => {
  try {
    await store.fetchProductOrders();
    console.log("Orders loaded:", store.orders);
    loading.value = false;
  } catch (error) {
    console.error("Error loading orders:", error);
    loading.value = false;
  }
});
</script>

<style scoped>
.accordion-button {
  padding: 0.75rem 1rem;
}

.accordion-button:not(.collapsed) {
  background-color: #dfe8ff;
}

.accordion-button:hover {
  background-color: #e8e8e8;
}
</style>
