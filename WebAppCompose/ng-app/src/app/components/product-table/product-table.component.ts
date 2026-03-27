import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ProductOrdersService } from '../../services/product-orders.service';
import { ProductTableTabComponent } from './product-table-tab.component';
import { ProductOrdersTabComponent } from './product-orders-tab.component';

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [FormsModule, ProductTableTabComponent, ProductOrdersTabComponent],
  template: `
    <div class="container-fluid py-3">

      <!-- 標題和標籤 -->
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h4>產品管理</h4>
        <ul class="nav" role="tablist">
          <li class="nav-item">
            <a class="nav-link" [class.active]="activeTab === 'table'"
               (click)="switchTab('table'); $event.preventDefault()" href="#">產品列表</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" [class.active]="activeTab === 'orders'"
               (click)="switchTab('orders'); $event.preventDefault()" href="#">訂單統計</a>
          </li>
        </ul>
      </div>

      <!-- Alert -->
      @if (ps.alert()) {
        <div class="mb-2">
          <div [class]="'alert ' + (ps.alert()!.type === 'success' ? 'alert-success' : 'alert-danger')">
            {{ ps.alert()!.message }}
          </div>
        </div>
      }

      @if (activeTab === 'table') {
        <app-product-table-tab />
      }

      @if (activeTab === 'orders') {
        <app-product-orders-tab />
      }

    </div>
  `
})
export class ProductTableComponent implements OnInit {
  ps = inject(ProductService);
  os = inject(ProductOrdersService);
  activeTab: 'table' | 'orders' = 'table';

  ngOnInit() {
    this.ps.fetchProducts();
  }

  switchTab(tab: 'table' | 'orders') {
    this.activeTab = tab;
    if (tab === 'orders' && this.os.orders().length === 0) {
      this.os.fetchProductOrders();
    }
  }
}
