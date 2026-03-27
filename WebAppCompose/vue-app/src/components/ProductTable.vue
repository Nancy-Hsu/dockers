<template>
  <div class="container-fluid py-3">
    <!-- 標題和標籤 -->
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4>產品管理</h4>
      <ul class="nav" role="tablist">
        <li class="nav-item">
          <a
            class="nav-link"
            :class="{ active: activeTab === 'table' }"
            @click="activeTab = 'table'"
            href="#"
          >
            產品列表
          </a>
        </li>
        <li class="nav-item">
          <a
            class="nav-link"
            :class="{ active: activeTab === 'orders' }"
            @click="activeTab = 'orders'"
            href="#"
          >
            訂單統計
          </a>
        </li>
      </ul>
    </div>

    <!-- Alert -->
    <div v-if="productStore.alert" class="mb-2">
      <div
        :class="[
          'alert',
          productStore.alert.type === 'success'
            ? 'alert-success'
            : 'alert-danger',
        ]"
      >
        {{ productStore.alert.message }}
      </div>
    </div>

    <!-- 產品列表標籤 -->
    <template v-if="activeTab === 'table'">
      <!-- 搜尋 + 新增 + 刪除 -->
      <div class="d-flex gap-2 mb-3">
        <input
          v-model="productStore.search"
          type="text"
          class="form-control"
          placeholder="搜尋產品名稱"
        />
        <RouterLink to="/products/create" class="btn btn-primary">
          <i class="bi bi-plus-circle me-1"></i> 新增
        </RouterLink>
        <button
          class="btn btn-danger"
          @click="productStore.deleteSelected"
          :disabled="productStore.selected.length === 0"
        >
          <i class="bi bi-trash me-1"></i> 刪除選取
        </button>
      </div>

      <!-- 資料表格 -->
      <div class="table-responsive">
        <table class="table table-sm table-hover table-bordered align-middle">
          <thead class="table-light sticky-top">
            <tr>
              <th style="width: 40px">
                <input
                  type="checkbox"
                  @change="toggleSelectAll"
                  :checked="
                    productStore.selected.length ===
                      productStore.paginatedProducts.length &&
                    productStore.paginatedProducts.length > 0
                  "
                />
              </th>
              <th
                @click="productStore.handleSort('productName')"
                style="cursor: pointer"
              >
                產品名稱
                <i
                  v-if="productStore.orderBy === 'productName'"
                  :class="
                    productStore.order === 'asc'
                      ? 'bi bi-caret-up-fill'
                      : 'bi bi-caret-down-fill'
                  "
                ></i>
              </th>
              <th
                @click="productStore.handleSort('securityID')"
                style="cursor: pointer"
              >
                安全 ID
                <i
                  v-if="productStore.orderBy === 'securityID'"
                  :class="
                    productStore.order === 'asc'
                      ? 'bi bi-caret-up-fill'
                      : 'bi bi-caret-down-fill'
                  "
                ></i>
              </th>
              <th
                @click="productStore.handleSort('unitPrice')"
                style="cursor: pointer"
              >
                單價
                <i
                  v-if="productStore.orderBy === 'unitPrice'"
                  :class="
                    productStore.order === 'asc'
                      ? 'bi bi-caret-up-fill'
                      : 'bi bi-caret-down-fill'
                  "
                ></i>
              </th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in productStore.paginatedProducts"
              :key="product.productID"
            >
              <td>
                <input
                  type="checkbox"
                  v-model="productStore.selected"
                  :value="product.productID"
                />
              </td>
              <td>{{ product.productName }}</td>
              <td>{{ product.securityID || "-" }}</td>
              <td>
                {{ product.unitPrice ? `$${product.unitPrice.toFixed(2)}` : "-" }}
              </td>
              <td>
                <RouterLink
                  :to="`/products/${product.productID}`"
                  class="btn btn-sm btn-secondary"
                >
                  <i class="bi bi-pencil-square me-1"></i> 編輯
                </RouterLink>
                <button
                  class="btn btn-sm btn-danger ms-1"
                  @click="deleteOne(product.productID)"
                >
                  <i class="bi bi-trash me-1"></i> 刪除
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 分頁 -->
      <nav>
        <ul class="pagination">
          <li class="page-item" :class="{ disabled: productStore.page === 0 }">
            <button
              class="page-link"
              @click="productStore.setPage(productStore.page - 1)"
            >
              <i class="bi bi-arrow-left"></i>
            </button>
          </li>
          <li
            v-for="n in productStore.totalPages"
            :key="n"
            class="page-item"
            :class="{ active: productStore.page === n - 1 }"
          >
            <button class="page-link" @click="productStore.setPage(n - 1)">
              {{ n }}
            </button>
          </li>
          <li
            class="page-item"
            :class="{
              disabled: productStore.page >= productStore.totalPages - 1,
            }"
          >
            <button
              class="page-link"
              @click="productStore.setPage(productStore.page + 1)"
            >
              <i class="bi bi-arrow-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </template>

    <!-- 訂單統計標籤 -->
    <template v-if="activeTab === 'orders'">
      <!-- 搜尋 + 篩選 + 排序 -->
      <div class="row mb-3">
        <div class="col-md-3">
          <input
            v-model="ordersStore.search"
            type="text"
            class="form-control form-control-sm"
            placeholder="搜尋產品名稱"
          />
        </div>

        <!-- 多選分類 -->
        <div class="col-md-4">
          <label class="form-label small">分類（可多選）</label>
          <div class="d-flex gap-2 flex-wrap">
            <div v-for="cat in ordersStore.categories" :key="cat" class="form-check">
              <input
                class="form-check-input"
                type="checkbox"
                :id="`cat-${cat}`"
                :checked="ordersStore.selectedCategories.includes(cat)"
                @change="ordersStore.toggleCategory(cat)"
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
            v-model="ordersStore.startDate"
            type="date"
            class="form-control form-control-sm"
          />
        </div>
        <div class="col-md-2">
          <input
            v-model="ordersStore.endDate"
            type="date"
            class="form-control form-control-sm"
          />
        </div>
      </div>

      <div class="row mb-3">
        <!-- 排序欄位 -->
        <div class="col-md-2">
          <select
            v-model="ordersStore.sortField"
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
            v-model="ordersStore.sortOrder"
            class="form-select form-select-sm"
          >
            <option value="desc">大 → 小</option>
            <option value="asc">小 → 大</option>
          </select>
        </div>

        <!-- 訂單筆數排序 -->
        <div class="col-md-2">
          <select
            v-model="ordersStore.sortByOrderCount"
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
              ordersStore.expandedAll ? 'btn-secondary' : 'btn-primary'
            "
            @click="ordersStore.toggleExpandAll()"
          >
            {{ ordersStore.expandedAll ? "收合全部" : "展開全部" }}
          </button>
        </div>

        <!-- 訂單總金額 -->
        <div class="col-md-2">
          <span class="text-success fw-bold">
            總金額：${{ ordersStore.grandTotal.toFixed(2) }}
          </span>
        </div>
      </div>

      <!-- 訂單列表（Accordion） -->
      <div class="accordion" id="ordersAccordion">
        <div
          v-for="(item, index) in ordersStore.filteredOrders"
          :key="index"
          class="accordion-item"
        >
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              :class="{
                collapsed:
                  !ordersStore.expandedAll &&
                  ordersStore.expanded !== index,
              }"
              type="button"
              @click="ordersStore.toggleExpanded(index)"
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
                  ordersStore.getProductTotal(item).toFixed(2)
                }}
              </span>
            </button>
          </h2>
          <div
            class="accordion-collapse collapse"
            :class="{
              show:
                ordersStore.expandedAll ||
                ordersStore.expanded === index,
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
                      <td>{{ ordersStore.formatDate(order.orderDate) }}</td>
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
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useProductStore } from "../stores/productStore";
import { useProductOrdersStore } from "../stores/productOrdersStore";

const productStore = useProductStore();
const ordersStore = useProductOrdersStore();
const activeTab = ref("table");

onMounted(() => {
  productStore.fetchProducts();
});

const toggleSelectAll = (event) => {
  if (event.target.checked) {
    productStore.selected = productStore.paginatedProducts.map(
      (p) => p.productID
    );
  } else {
    productStore.selected = [];
  }
};

const deleteOne = async (id) => {
  if (confirm("確定要刪除嗎？")) {
    await productStore.deleteProduct(id);
  }
};

// 当切换到订单标签时加载数据
const handleTabChange = (tab) => {
  activeTab.value = tab;
  if (tab === "orders" && ordersStore.orders.length === 0) {
    ordersStore.fetchOrders();
  }
};
</script>

<style scoped>
.form-control {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25;
  height: auto;
}

.btn {
  padding: 0.25rem 0.5rem;
  font-size: 0.875rem;
}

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
