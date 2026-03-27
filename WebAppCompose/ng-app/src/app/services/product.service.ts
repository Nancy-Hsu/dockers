// src/app/services/product.service.ts
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Product {
  productID: number;
  productName: string;
  securityID?: string;
  unitPrice?: number | null;
  unitsInStock?: number | null;
  unitsOnOrder?: number | null;
  reorderLevel?: number | null;
  discontinued?: boolean;
}

const API_BASE_URL = 'http://host.docker.internal:8888';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  products = signal<Product[]>([]);
  alert = signal<{ message: string; type: string } | null>(null);
  search = signal('');
  orderBy = signal<keyof Product>('productID');
  order = signal<'asc' | 'desc'>('asc');
  page = signal(0);
  readonly rowsPerPage = 5;
  selected = signal<number[]>([]);

  filteredProducts = computed(() =>
    this.products().filter(p =>
      p.productName.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  sortedProducts = computed(() =>
    [...this.filteredProducts()].sort((a, b) => {
      const valA = a[this.orderBy()] as any;
      const valB = b[this.orderBy()] as any;
      if (valA == null) return 1;
      if (valB == null) return -1;
      if (this.order() === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    })
  );

  paginatedProducts = computed(() =>
    this.sortedProducts().slice(
      this.page() * this.rowsPerPage,
      this.page() * this.rowsPerPage + this.rowsPerPage
    )
  );

  totalPages = computed(() =>
    Math.ceil(this.sortedProducts().length / this.rowsPerPage)
  );

  showAlert(message: string, type = 'success') {
    this.alert.set({ message, type });
    setTimeout(() => this.alert.set(null), 3000);
  }

  handleSort(column: keyof Product) {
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

  async fetchProducts() {
    try {
      const data = await firstValueFrom(this.http.get<Product[]>(`${API_BASE_URL}/Products`));
      this.products.set(data);
      this.showAlert('載入成功！');
    } catch (error: any) {
      this.showAlert('載入失敗：' + error.message, 'danger');
    }
  }

  async fetchProductById(id: string | number): Promise<Product | null> {
    try {
      return await firstValueFrom(this.http.get<Product>(`${API_BASE_URL}/Products/ForUpdate/${id}`));
    } catch (error: any) {
      this.showAlert('讀取失敗：' + error.message, 'danger');
      return null;
    }
  }

  async addProduct(formData: Partial<Product>) {
    try {
      const data = await firstValueFrom(this.http.post<Product>(`${API_BASE_URL}/Products`, formData));
      this.products.update(ps => [...ps, data]);
      this.showAlert('新增成功！');
      return data;
    } catch (error: any) {
      this.showAlert('新增失敗：' + error.message, 'danger');
      throw error;
    }
  }

  async updateProduct(id: string | number, formData: Partial<Product>) {
    try {
      await firstValueFrom(this.http.put(`${API_BASE_URL}/Products/${id}`, formData));
      this.products.update(ps =>
        ps.map(p => p.productID === Number(id) ? { ...p, ...formData } : p)
      );
      this.showAlert('修改成功！');
    } catch (error: any) {
      this.showAlert('修改失敗：' + error.message, 'danger');
      throw error;
    }
  }

  async deleteProduct(id: number) {
    try {
      await firstValueFrom(this.http.delete(`${API_BASE_URL}/Products/${id}`));
      this.products.update(ps => ps.filter(p => p.productID !== id));
      this.showAlert('刪除成功！');
    } catch (error: any) {
      this.showAlert('刪除失敗：' + error.message, 'danger');
      throw error;
    }
  }

  async deleteSelected() {
    try {
      await Promise.all(
        this.selected().map(id =>
          firstValueFrom(this.http.delete(`${API_BASE_URL}/Products/${id}`))
        )
      );
      this.products.update(ps => ps.filter(p => !this.selected().includes(p.productID)));
      this.selected.set([]);
      this.showAlert('刪除成功！');
    } catch (error: any) {
      this.showAlert('刪除失敗：' + error.message, 'danger');
    }
  }
}
