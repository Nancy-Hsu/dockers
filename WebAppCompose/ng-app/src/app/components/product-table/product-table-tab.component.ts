import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-table-tab',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <!-- 搜尋 + 新增 + 刪除 -->
    <div class="d-flex gap-2 mb-3">
      <input
        [ngModel]="ps.search()"
        (ngModelChange)="ps.search.set($event)"
        type="text" class="form-control" placeholder="搜尋產品名稱" />
      <a routerLink="/products/create" class="btn btn-primary">
        <i class="bi bi-plus-circle me-1"></i> 新增
      </a>
      <button class="btn btn-danger"
        (click)="ps.deleteSelected()"
        [disabled]="ps.selected().length === 0">
        <i class="bi bi-trash me-1"></i> 刪除選取
      </button>
    </div>

    <!-- 資料表格 -->
    <div class="table-responsive">
      <table class="table table-sm table-hover table-bordered align-middle">
        <thead class="table-light sticky-top">
          <tr>
            <th style="width: 40px">
              <input type="checkbox"
                [checked]="allSelected()"
                (change)="toggleSelectAll($event)" />
            </th>
            <th (click)="ps.handleSort('productName')" style="cursor: pointer">
              產品名稱
              @if (ps.orderBy() === 'productName') {
                <i [class]="ps.order() === 'asc' ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
              }
            </th>
            <th (click)="ps.handleSort('securityID')" style="cursor: pointer">
              安全 ID
              @if (ps.orderBy() === 'securityID') {
                <i [class]="ps.order() === 'asc' ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
              }
            </th>
            <th (click)="ps.handleSort('unitPrice')" style="cursor: pointer">
              單價
              @if (ps.orderBy() === 'unitPrice') {
                <i [class]="ps.order() === 'asc' ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
              }
            </th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          @for (product of ps.paginatedProducts(); track product.productID) {
            <tr>
              <td>
                <input type="checkbox"
                  [checked]="ps.selected().includes(product.productID)"
                  (change)="toggleSelect(product.productID)" />
              </td>
              <td>{{ product.productName }}</td>
              <td>{{ product.securityID || '-' }}</td>
              <td>{{ product.unitPrice ? ('$' + product.unitPrice.toFixed(2)) : '-' }}</td>
              <td>
                <a [routerLink]="['/products', product.productID]" class="btn btn-sm btn-secondary">
                  <i class="bi bi-pencil-square me-1"></i> 編輯
                </a>
                <button class="btn btn-sm btn-danger ms-1" (click)="deleteOne(product.productID)">
                  <i class="bi bi-trash me-1"></i> 刪除
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    <!-- 分頁 -->
    <nav>
      <ul class="pagination">
        <li class="page-item" [class.disabled]="ps.page() === 0">
          <button class="page-link" (click)="ps.setPage(ps.page() - 1)">
            <i class="bi bi-arrow-left"></i>
          </button>
        </li>
        @for (n of pageNumbers(); track n) {
          <li class="page-item" [class.active]="ps.page() === n - 1">
            <button class="page-link" (click)="ps.setPage(n - 1)">{{ n }}</button>
          </li>
        }
        <li class="page-item" [class.disabled]="ps.page() >= ps.totalPages() - 1">
          <button class="page-link" (click)="ps.setPage(ps.page() + 1)">
            <i class="bi bi-arrow-right"></i>
          </button>
        </li>
      </ul>
    </nav>
  `
})
export class ProductTableTabComponent {
  ps = inject(ProductService);

  allSelected = computed(() => {
    const paginated = this.ps.paginatedProducts();
    return paginated.length > 0 && this.ps.selected().length === paginated.length;
  });

  pageNumbers = computed(() =>
    Array.from({ length: this.ps.totalPages() }, (_, i) => i + 1)
  );

  toggleSelectAll(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.ps.selected.set(
      checked ? this.ps.paginatedProducts().map(p => p.productID) : []
    );
  }

  toggleSelect(id: number) {
    this.ps.selected.update(sel =>
      sel.includes(id) ? sel.filter(s => s !== id) : [...sel, id]
    );
  }

  async deleteOne(id: number) {
    if (confirm('確定要刪除嗎？')) {
      await this.ps.deleteProduct(id);
    }
  }
}
