import { Component, inject, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-data-table-pro',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container py-3">

      @if (store.alert()) {
        <div class="mb-2">
          <div [class]="'alert ' + (store.alert()!.type === 'success' ? 'alert-success' : 'alert-danger')">
            {{ store.alert()!.message }}
          </div>
        </div>
      }

      <!-- 搜尋 + 新增 + 刪除 -->
      <div class="d-flex gap-2 mb-3">
        <input [ngModel]="store.search()" (ngModelChange)="store.search.set($event)"
          type="text" class="form-control" placeholder="搜尋姓名" />
        <input [(ngModel)]="newName" type="text" class="form-control" placeholder="姓名" />
        <input [(ngModel)]="newAge" type="number" class="form-control" placeholder="年齡" />
        <button class="btn btn-primary" (click)="addRow()">
          <i class="bi bi-plus-circle me-1"></i> 新增
        </button>
        <button class="btn btn-danger"
          (click)="store.deleteSelected()"
          [disabled]="store.selected().length === 0">
          <i class="bi bi-trash me-1"></i> 刪除選取
        </button>
      </div>

      <!-- 資料表格 -->
      <div class="table-responsive" style="max-height: 400px;">
        <table class="table table-sm table-hover table-bordered align-middle">
          <thead class="table-light sticky-top">
            <tr>
              <th style="width: 40px;"></th>
              <th (click)="store.handleSort('name')" style="cursor: pointer">
                姓名
                @if (store.orderBy() === 'name') {
                  <i [class]="store.order() === 'asc' ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
                }
              </th>
              <th (click)="store.handleSort('age')" style="cursor: pointer">
                年齡
                @if (store.orderBy() === 'age') {
                  <i [class]="store.order() === 'asc' ? 'bi bi-caret-up-fill' : 'bi bi-caret-down-fill'"></i>
                }
              </th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            @for (row of store.paginatedRows(); track row.id) {
              <tr>
                <td>
                  <input type="checkbox"
                    [checked]="store.selected().includes(row.id)"
                    (change)="store.toggleSelect(row.id)" />
                </td>
                <td>{{ row.name }}</td>
                <td>{{ row.age }}</td>
                <td>
                  <button class="btn btn-sm btn-secondary" (click)="store.openEdit(row)">
                    <i class="bi bi-pencil-square me-1"></i> 編輯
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
          <li class="page-item" [class.disabled]="store.page() === 0">
            <button class="page-link" (click)="store.setPage(store.page() - 1)">
              <i class="bi bi-arrow-left"></i>
            </button>
          </li>
          @for (n of pageNumbers(); track n) {
            <li class="page-item" [class.active]="store.page() === n - 1">
              <button class="page-link" (click)="store.setPage(n - 1)">{{ n }}</button>
            </li>
          }
          <li class="page-item" [class.disabled]="store.page() >= store.totalPages() - 1">
            <button class="page-link" (click)="store.setPage(store.page() + 1)">
              <i class="bi bi-arrow-right"></i>
            </button>
          </li>
        </ul>
      </nav>

      <!-- 編輯 Modal -->
      @if (store.editRow()) {
        <div class="modal fade show" tabindex="-1" style="display: block;">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">
                  <i class="bi bi-pencil-square me-1"></i> 編輯資料
                </h5>
                <button type="button" class="btn-close" (click)="store.closeEdit()"></button>
              </div>
              <div class="modal-body">
                <div class="mb-2">
                  <label class="form-label">姓名</label>
                  <input [ngModel]="store.editRow()!.name"
                    (ngModelChange)="store.updateEditField('name', $event)"
                    type="text" class="form-control" />
                </div>
                <div class="mb-2">
                  <label class="form-label">年齡</label>
                  <input [ngModel]="store.editRow()!.age"
                    (ngModelChange)="store.updateEditField('age', +$event)"
                    type="number" class="form-control" />
                </div>
              </div>
              <div class="modal-footer">
                <button class="btn btn-secondary" (click)="store.closeEdit()">
                  <i class="bi bi-x-circle me-1"></i> 取消
                </button>
                <button class="btn btn-primary" (click)="store.saveEdit()">
                  <i class="bi bi-check-circle me-1"></i> 儲存
                </button>
              </div>
            </div>
          </div>
        </div>
        <div class="modal-backdrop fade show"></div>
      }

    </div>
  `
})
export class DataTableProComponent {
  store = inject(UserService);
  newName = '';
  newAge: number | null = null;

  pageNumbers = computed(() =>
    Array.from({ length: this.store.totalPages() }, (_, i) => i + 1)
  );

  addRow() {
    if (this.newName && this.newAge != null) {
      this.store.addRow(this.newName, this.newAge);
      this.newName = '';
      this.newAge = null;
    }
  }
}
