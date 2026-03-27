// src/app/services/product-orders.service.ts
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface OrderDetail {
  orderID: number;
  orderDate: string;
  quantity: number;
  unitPrice: number;
  discount: number;
}

export interface ProductOrder {
  productName: string;
  supplier?: string;
  category?: string;
  unitPrice?: number;
  orders: OrderDetail[];
}

const API_BASE_URL = 'http://host.docker.internal:8888';

@Injectable({ providedIn: 'root' })
export class ProductOrdersService {
  private http = inject(HttpClient);

  orders = signal<ProductOrder[]>([]);
  expanded = signal<number | null>(null);
  expandedAll = signal(false);
  search = signal('');
  sortOrder = signal<'asc' | 'desc'>('desc');
  sortField = signal<'total' | 'name' | 'category'>('total');
  selectedCategories = signal<string[]>([]);
  sortByOrderCount = signal<'asc' | 'desc' | 'none'>('none');
  startDate = signal('');
  endDate = signal('');
  alert = signal<{ message: string; type: string } | null>(null);

  categories = computed(() => {
    const cats = new Set(this.orders().map(o => o.category ?? '未分類'));
    return ['全部', ...Array.from(cats)];
  });

  filteredOrders = computed(() => {
    const search = this.search().toLowerCase();
    const selectedCats = this.selectedCategories();
    const start = this.startDate() ? new Date(this.startDate()) : null;
    const end = this.endDate() ? new Date(this.endDate()) : null;
    const sortField = this.sortField();
    const sortOrder = this.sortOrder();
    const sortByCount = this.sortByOrderCount();

    return this.orders()
      .filter(item => item.productName?.toLowerCase().includes(search))
      .filter(item => {
        if (selectedCats.length === 0) return true;
        return selectedCats.includes(item.category ?? '未分類');
      })
      .filter(item => {
        if (!start && !end) return true;
        return item.orders.some(o => {
          const d = new Date(o.orderDate);
          if (start && d < start) return false;
          if (end && d > end) return false;
          return true;
        });
      })
      .sort((a, b) => {
        const totalA = a.orders?.reduce((s, o) => s + o.quantity * o.unitPrice * (1 - o.discount), 0) ?? 0;
        const totalB = b.orders?.reduce((s, o) => s + o.quantity * o.unitPrice * (1 - o.discount), 0) ?? 0;

        if (sortByCount !== 'none') {
          const diff = (a.orders?.length ?? 0) - (b.orders?.length ?? 0);
          if (diff !== 0) return sortByCount === 'asc' ? diff : -diff;
        }
        if (sortField === 'category') {
          const r = (a.category ?? '').localeCompare(b.category ?? '');
          if (r !== 0) return sortOrder === 'asc' ? r : -r;
        }
        if (sortField === 'total') {
          const diff = totalA - totalB;
          if (diff !== 0) return sortOrder === 'asc' ? diff : -diff;
        }
        if (sortField === 'name') {
          const r = (a.productName ?? '').localeCompare(b.productName ?? '');
          if (r !== 0) return sortOrder === 'asc' ? r : -r;
        }
        return 0;
      });
  });

  grandTotal = computed(() =>
    this.filteredOrders().reduce((sum, item) =>
      sum + (item.orders?.reduce((s, o) => s + o.quantity * o.unitPrice * (1 - o.discount), 0) ?? 0)
    , 0)
  );

  showAlert(message: string, type = 'success') {
    this.alert.set({ message, type });
    setTimeout(() => this.alert.set(null), 3000);
  }

  async fetchProductOrders() {
    try {
      const data = await firstValueFrom(
        this.http.get<ProductOrder[]>(`${API_BASE_URL}/Products/ProductOrders`)
      );
      this.orders.set(data);
      this.showAlert('載入成功！');
    } catch (error: any) {
      this.showAlert('載入失敗：' + error.message, 'danger');
    }
  }

  toggleExpanded(index: number) {
    if (this.expandedAll()) return;
    this.expanded.set(this.expanded() === index ? null : index);
  }

  toggleExpandAll() {
    const next = !this.expandedAll();
    this.expandedAll.set(next);
    this.expanded.set(next ? -1 : null);
  }

  toggleCategory(category: string) {
    this.selectedCategories.update(cats => {
      const idx = cats.indexOf(category);
      return idx > -1 ? cats.filter(c => c !== category) : [...cats, category];
    });
  }

  getProductTotal(item: ProductOrder): number {
    return item.orders?.reduce((s, o) => s + o.quantity * o.unitPrice * (1 - o.discount), 0) ?? 0;
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  }
}
