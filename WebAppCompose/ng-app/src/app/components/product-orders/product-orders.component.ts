import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductOrdersService } from '../../services/product-orders.service';

@Component({
  selector: 'app-product-orders',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    .accordion-button { padding: 0.75rem 1rem; }
    .accordion-button:not(.collapsed) { background-color: #dfe8ff; }
    .accordion-button:hover { background-color: #e8e8e8; }
  `],
  template: `
    <div class="container-fluid py-3">
      <h4 class="mb-3">
        <i class="bi bi-graph-up me-2"></i>訂單統計
      </h4>

      @if (store.alert()) {
        <div class="mb-2">
          <div [class]="'alert ' + (store.alert()!.type === 'success' ? 'alert-success' : 'alert-danger')">
            {{ store.alert()!.message }}
          </div>
        </div>
      }

      <!-- 搜尋 + 篩選 + 排序 -->
      <div class="row mb-3">
        <div class="col-md-3">
          <input [ngModel]="store.search()" (ngModelChange)="store.search.set($event)"
            type="text" class="form-control form-control-sm" placeholder="搜尋產品名稱" />
        </div>
        <div class="col-md-4">
          <label class="form-label small">分類（可多選）</label>
          <div class="d-flex gap-2 flex-wrap">
            @for (cat of store.categories(); track cat) {
              <div class="form-check">
                <input class="form-check-input" type="checkbox"
                  [id]="'cat-' + cat"
                  [checked]="store.selectedCategories().includes(cat)"
                  (change)="store.toggleCategory(cat)" />
                <label class="form-check-label" [for]="'cat-' + cat">{{ cat }}</label>
              </div>
            }
          </div>
        </div>
        <div class="col-md-2">
          <input [ngModel]="store.startDate()" (ngModelChange)="store.startDate.set($event)"
            type="date" class="form-control form-control-sm" />
        </div>
        <div class="col-md-2">
          <input [ngModel]="store.endDate()" (ngModelChange)="store.endDate.set($event)"
            type="date" class="form-control form-control-sm" />
        </div>
      </div>

      <div class="row mb-3">
        <div class="col-md-2">
          <select [ngModel]="store.sortField()" (ngModelChange)="store.sortField.set($event)"
            class="form-select form-select-sm">
            <option value="total">訂單總金額</option>
            <option value="name">產品名稱</option>
            <option value="category">分類</option>
          </select>
        </div>
        <div class="col-md-2">
          <select [ngModel]="store.sortOrder()" (ngModelChange)="store.sortOrder.set($event)"
            class="form-select form-select-sm">
            <option value="desc">大 → 小</option>
            <option value="asc">小 → 大</option>
          </select>
        </div>
        <div class="col-md-2">
          <select [ngModel]="store.sortByOrderCount()" (ngModelChange)="store.sortByOrderCount.set($event)"
            class="form-select form-select-sm">
            <option value="none">不排序</option>
            <option value="desc">多 → 少</option>
            <option value="asc">少 → 多</option>
          </select>
        </div>
        <div class="col-md-2">
          <button class="btn btn-sm"
            [class.btn-secondary]="store.expandedAll()"
            [class.btn-primary]="!store.expandedAll()"
            (click)="store.toggleExpandAll()">
            {{ store.expandedAll() ? '收合全部' : '展開全部' }}
          </button>
        </div>
        <div class="col-md-2">
          <span class="text-success fw-bold">
            總金額：{{ '$' + store.grandTotal().toFixed(2) }}
          </span>
        </div>
      </div>

      <!-- Accordion -->
      <div class="accordion" id="ordersAccordion">
        @for (item of store.filteredOrders(); track item.productName; let index = $index) {
          <div class="accordion-item">
            <h2 class="accordion-header">
              <button class="accordion-button"
                [class.collapsed]="!store.expandedAll() && store.expanded() !== index"
                type="button"
                (click)="store.toggleExpanded(index)">
                <span class="badge bg-primary me-2">{{ item.orders?.length ?? 0 }}</span>
                <strong>{{ item.productName ?? 'N/A' }}</strong>
                <span class="ms-3 text-muted small">
                  供應商：{{ item.supplier ?? 'N/A' }} | 分類：{{ item.category ?? 'N/A' }} | 單價：{{ item.unitPrice ?? 'N/A' }}
                </span>
                <span class="ms-auto text-primary fw-bold">
                  本產品訂單總金額：{{ '$' + store.getProductTotal(item).toFixed(2) }}
                </span>
              </button>
            </h2>
            <div class="accordion-collapse collapse"
              [class.show]="store.expandedAll() || store.expanded() === index">
              <div class="accordion-body">
                <h6 class="mb-2">訂單明細</h6>
                <div class="table-responsive">
                  <table class="table table-sm table-bordered">
                    <thead class="table-light">
                      <tr>
                        <th>訂單編號</th><th>訂單日期</th><th>數量</th>
                        <th>單價</th><th>折扣</th><th>小計</th>
                      </tr>
                    </thead>
                    <tbody>
                      @for (order of item.orders; track order.orderID) {
                        <tr>
                          <td>{{ order.orderID }}</td>
                          <td>{{ store.formatDate(order.orderDate) }}</td>
                          <td>{{ order.quantity }}</td>
                          <td>{{ order.unitPrice }}</td>
                          <td>{{ (order.discount * 100).toFixed(0) }}%</td>
                          <td>{{ (order.quantity * order.unitPrice * (1 - order.discount)).toFixed(2) }}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class ProductOrdersComponent implements OnInit {
  store = inject(ProductOrdersService);

  ngOnInit() {
    this.store.fetchProductOrders();
  }
}
