import { defineStore } from "pinia";

export const useUserStorePro = defineStore("userStorepro", {
  state: () => ({
    rows: Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      name: `使用者${i + 1}`,
      age: 20 + (i % 10),
    })),
    alert: null,
    search: "",
    orderBy: "age",
    order: "asc",
    page: 0,
    rowsPerPage: 5,
    selected: [],
    editRow: null,
    newName: "",
    newAge: "",
  }),
  getters: {
    filteredRows(state) {
      return state.rows.filter((row) =>
        row.name.toLowerCase().includes(state.search.toLowerCase())
      );
    },
    sortedRows(state) {
      return [...this.filteredRows].sort((a, b) => {
        const valA = a[state.orderBy];
        const valB = b[state.orderBy];
        if (state.order === "asc") return valA > valB ? 1 : -1;
        return valA < valB ? 1 : -1;
      });
    },
    paginatedRows(state) {
      return this.sortedRows.slice(
        state.page * state.rowsPerPage,
        state.page * state.rowsPerPage + state.rowsPerPage
      );
    },
    totalPages(state) {
      return Math.ceil(this.sortedRows.length / state.rowsPerPage);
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
    toggleSelect(id) {
      if (this.selected.includes(id)) {
        this.selected = this.selected.filter((x) => x !== id);
      } else {
        this.selected.push(id);
      }
    },
    addRow() {
      if (!this.newName || !this.newAge) return;
      this.rows.push({
        id: this.rows.length + 1,
        name: this.newName,
        age: Number(this.newAge),
      });
      this.newName = "";
      this.newAge = "";
      this.showAlert("新增成功！");
    },
    openEdit(row) {
      this.editRow = { ...row };
    },
    closeEdit() {
      this.editRow = null;
    },
    saveEdit() {
      if (!this.editRow) return;
      this.rows = this.rows.map((r) =>
        r.id === this.editRow.id ? this.editRow : r
      );
      this.closeEdit();
      this.showAlert("修改成功！");
    },
    deleteSelected() {
      this.rows = this.rows.filter((row) => !this.selected.includes(row.id));
      this.selected = [];
      this.showAlert("刪除成功！");
    },
  },
});
