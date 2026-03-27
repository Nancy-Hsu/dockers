import { Injectable, signal, computed } from '@angular/core';

export interface UserRow {
  id: number;
  name: string;
  age: number;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  rows = signal<UserRow[]>(
    Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      name: `使用者${i + 1}`,
      age: 20 + (i % 10),
    }))
  );
  alert = signal<{ message: string; type: string } | null>(null);
  search = signal('');
  orderBy = signal<keyof UserRow>('age');
  order = signal<'asc' | 'desc'>('asc');
  page = signal(0);
  readonly rowsPerPage = 5;
  selected = signal<number[]>([]);
  editRow = signal<UserRow | null>(null);

  filteredRows = computed(() =>
    this.rows().filter(r =>
      r.name.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  sortedRows = computed(() =>
    [...this.filteredRows()].sort((a, b) => {
      const valA = a[this.orderBy()];
      const valB = b[this.orderBy()];
      if (this.order() === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    })
  );

  paginatedRows = computed(() =>
    this.sortedRows().slice(
      this.page() * this.rowsPerPage,
      this.page() * this.rowsPerPage + this.rowsPerPage
    )
  );

  totalPages = computed(() =>
    Math.ceil(this.sortedRows().length / this.rowsPerPage)
  );

  showAlert(message: string, type = 'success') {
    this.alert.set({ message, type });
    setTimeout(() => this.alert.set(null), 3000);
  }

  handleSort(column: keyof UserRow) {
    if (this.orderBy() === column) {
      this.order.set(this.order() === 'asc' ? 'desc' : 'asc');
    } else {
      this.orderBy.set(column);
      this.order.set('asc');
    }
  }

  setPage(newPage: number) {
    if (newPage >= 0 && newPage < this.totalPages()) {
      this.page.set(newPage);
    }
  }

  toggleSelect(id: number) {
    this.selected.update(sel =>
      sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]
    );
  }

  addRow(name: string, age: number) {
    if (!name || !age) return;
    this.rows.update(rows => [
      ...rows,
      { id: rows.length + 1, name, age: Number(age) }
    ]);
    this.showAlert('新增成功！');
  }

  openEdit(row: UserRow) {
    this.editRow.set({ ...row });
  }

  closeEdit() {
    this.editRow.set(null);
  }

  saveEdit() {
    const editing = this.editRow();
    if (!editing) return;
    this.rows.update(rows =>
      rows.map(r => r.id === editing.id ? { ...editing } : r)
    );
    this.closeEdit();
    this.showAlert('修改成功！');
  }

  deleteSelected() {
    this.rows.update(rows =>
      rows.filter(r => !this.selected().includes(r.id))
    );
    this.selected.set([]);
    this.showAlert('刪除成功！');
  }

  updateEditField(field: keyof UserRow, value: string | number) {
    const current = this.editRow();
    if (!current) return;
    this.editRow.set({ ...current, [field]: value });
  }
}
