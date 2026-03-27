// src/stores/productOrdersStore.js
import { defineStore } from "pinia";
import axios from "axios";

const API_BASE_URL = "http://host.docker.internal:8888";

export const useProductOrdersStore = defineStore("productOrdersStore", {
  state: () => ({
    orders: [],
    expanded: null,
    expandedAll: false,
    search: "",
    sortOrder: "desc",
    sortField: "total", // total | name | category
    selectedCategories: [],
    sortByOrderCount: "none", // asc | desc | none
    startDate: "",
    endDate: "",
    alert: null,
  }),

  getters: {
    // 自動萃取分類
    categories(state) {
      const cats = new Set(state.orders.map((o) => o.category ?? "未分類"));
      return ["全部", ...Array.from(cats)];
    },

    // 多條件複合篩選 + 排序
    filteredOrders(state) {
      return state.orders
        // 搜尋產品名稱
        .filter((item) =>
          item.productName?.toLowerCase().includes(state.search.toLowerCase())
        )
        // 多選分類篩選
        .filter((item) => {
          if (state.selectedCategories.length === 0) return true;
          return state.selectedCategories.includes(item.category ?? "未分類");
        })
        // 日期區間篩選
        .filter((item) => {
          if (!state.startDate && !state.endDate) return true;
          return item.orders.some((o) => {
            const d = new Date(o.orderDate);
            const s = state.startDate ? new Date(state.startDate) : null;
            const e = state.endDate ? new Date(state.endDate) : null;
            if (s && d < s) return false;
            if (e && d > e) return false;
            return true;
          });
        })
        // 多條件複合排序
        .sort((a, b) => {
          const totalA = a.orders?.reduce(
            (s, o) => s + o.quantity * o.unitPrice * (1 - o.discount),
            0
          ) ?? 0;
          const totalB = b.orders?.reduce(
            (s, o) => s + o.quantity * o.unitPrice * (1 - o.discount),
            0
          ) ?? 0;

          // 1️⃣訂單筆數排序
          if (state.sortByOrderCount !== "none") {
            const countA = a.orders?.length ?? 0;
            const countB = b.orders?.length ?? 0;

            if (countA < countB) return state.sortByOrderCount === "asc" ? -1 : 1;
            if (countA > countB) return state.sortByOrderCount === "asc" ? 1 : -1;
          }

          // 2️⃣ 依分類排序
          if (state.sortField === "category") {
            if (a.category < b.category)
              return state.sortOrder === "asc" ? -1 : 1;
            if (a.category > b.category)
              return state.sortOrder === "asc" ? 1 : -1;
          }

          // 3️⃣ 依總金額排序
          if (state.sortField === "total") {
            if (totalA < totalB) return state.sortOrder === "asc" ? -1 : 1;
            if (totalA > totalB) return state.sortOrder === "asc" ? 1 : -1;
          }

          // 4️⃣ 依產品名稱排序
          if (state.sortField === "name") {
            if (a.productName < b.productName)
              return state.sortOrder === "asc" ? -1 : 1;
            if (a.productName > b.productName)
              return state.sortOrder === "asc" ? 1 : -1;
          }

          return 0;
        });
    },

    // 所有產品的訂單總金額
    grandTotal(state) {
      return this.filteredOrders.reduce((sum, item) => {
        const productTotal = item.orders?.reduce(
          (s, o) => s + o.quantity * o.unitPrice * (1 - o.discount),
          0
        ) ?? 0;
        return sum + productTotal;
      }, 0);
    },
  },

  actions: {
    showAlert(message, type = "success") {
      this.alert = { message, type };
      setTimeout(() => (this.alert = null), 3000);
    },

    // 載入 ProductOrders（ProductOrders 端點）
    async fetchProductOrders() {
      try {
        const response = await axios.get(`${API_BASE_URL}/Products/ProductOrders`);
        this.orders = response.data;
        this.showAlert("載入成功！");
      } catch (error) {
        this.showAlert("載入失敗：" + error.message, "danger");
      }
    },

    // 展開/收合單個
    toggleExpanded(index) {
      if (this.expandedAll) return;
      this.expanded = this.expanded === index ? null : index;
    },

    // 展開全部 / 收合全部
    toggleExpandAll() {
      this.expandedAll = !this.expandedAll;
      this.expanded = this.expandedAll ? -1 : null;
    },

    // 切換分類選擇
    toggleCategory(category) {
      const index = this.selectedCategories.indexOf(category);
      if (index > -1) {
        this.selectedCategories.splice(index, 1);
      } else {
        this.selectedCategories.push(category);
      }
    },

    // 計算產品訂單總金額
    getProductTotal(item) {
      return (
        item.orders?.reduce(
          (s, o) => s + o.quantity * o.unitPrice * (1 - o.discount),
          0
        ) ?? 0
      );
    },

    // 格式化日期
    formatDate(dateString) {
      if (!dateString) return "N/A";
      return new Date(dateString).toLocaleDateString();
    },
  },
});
