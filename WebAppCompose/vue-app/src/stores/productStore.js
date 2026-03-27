// src/stores/productStore.js
import { defineStore } from "pinia";
import axios from "axios";

const API_BASE_URL = "http://host.docker.internal:8888";

export const useProductStore = defineStore("productStore", {
  state: () => ({
    products: [],
    alert: null,
    search: "",
    orderBy: "productID",
    order: "asc",
    page: 0,
    rowsPerPage: 5,
    selected: [],
    editProduct: null,
  }),

  getters: {
    filteredProducts(state) {
      return state.products.filter((p) =>
        p.productName.toLowerCase().includes(state.search.toLowerCase())
      );
    },
    sortedProducts(state) {
      return [...this.filteredProducts].sort((a, b) => {
        const valA = a[state.orderBy];
        const valB = b[state.orderBy];
        if (state.order === "asc") return valA > valB ? 1 : -1;
        return valA < valB ? 1 : -1;
      });
    },
    paginatedProducts(state) {
      return this.sortedProducts.slice(
        state.page * state.rowsPerPage,
        state.page * state.rowsPerPage + state.rowsPerPage
      );
    },
    totalPages(state) {
      return Math.ceil(this.sortedProducts.length / state.rowsPerPage);
    },
  },

  actions: {
    showAlert(message, type = "success") {
      this.alert = { message, type };
      setTimeout(() => (this.alert = null), 3000);
    },

    handleSort(column) {
      if (this.orderBy === column) {
        this.order = this.order === "asc" ? "desc" : "asc";
      } else {
        this.orderBy = column;
        this.order = "asc";
      }
    },

    setPage(newPage) {
      if (newPage >= 0 && newPage < this.totalPages) {
        this.page = newPage;
      }
    },

    // 讀取所有產品
    async fetchProducts() {
      try {
        const response = await axios.get(`${API_BASE_URL}/Products`);
        this.products = response.data;
        this.showAlert("載入成功！");
      } catch (error) {
        this.showAlert("載入失敗：" + error.message, "danger");
      }
    },

    // 讀取單個產品
    async fetchProductById(id) {
      try {
        const response = await axios.get(`${API_BASE_URL}/Products/ForUpdate/${id}`);
        return response.data;
      } catch (error) {
        this.showAlert("讀取失敗：" + error.message, "danger");
        return null;
      }
    },

    // 新增產品
    async addProduct(formData) {
      try {
        const response = await axios.post(
          `${API_BASE_URL}/Products`,
          formData
        );
        this.products.push(response.data);
        this.showAlert("新增成功！");
        return response.data;
      } catch (error) {
        this.showAlert("新增失敗：" + error.message, "danger");
        throw error;
      }
    },

    // 修改產品
    async updateProduct(id, formData) {
      try {
        await axios.put(`${API_BASE_URL}/Products/${id}`, formData);
        const index = this.products.findIndex((p) => p.productID === id);
        if (index !== -1) {
          this.products[index] = { ...this.products[index], ...formData };
        }
        this.showAlert("修改成功！");
      } catch (error) {
        this.showAlert("修改失敗：" + error.message, "danger");
        throw error;
      }
    },

    // 刪除產品
    async deleteProduct(id) {
      try {
        await axios.delete(`${API_BASE_URL}/Products/${id}`);
        this.products = this.products.filter((p) => p.productID !== id);
        this.showAlert("刪除成功！");
      } catch (error) {
        this.showAlert("刪除失敗：" + error.message, "danger");
        throw error;
      }
    },

    // 刪除選取的產品
    async deleteSelected() {
      try {
        await Promise.all(
          this.selected.map((id) => 
            axios.delete(`${API_BASE_URL}/Products/${id}`)
          )
        );
        this.products = this.products.filter(
          (p) => !this.selected.includes(p.productID)
        );
        this.selected = [];
        this.showAlert("刪除成功！");
      } catch (error) {
        this.showAlert("刪除失敗：" + error.message, "danger");
        throw error;
      }
    },

    openEdit(product) {
      this.editProduct = { ...product };
    },

    closeEdit() {
      this.editProduct = null;
    },

    async saveEdit() {
      if (!this.editProduct) return;
      await this.updateProduct(this.editProduct.productID, this.editProduct);
      this.closeEdit();
    },
  },
});
