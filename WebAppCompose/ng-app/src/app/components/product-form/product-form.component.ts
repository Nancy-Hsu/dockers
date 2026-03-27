import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { validateProduct, FormErrors } from '../../schemas/product-schema';

interface ProductFormData {
  productName: string;
  securityID: string;
  unitPrice: number | null;
  unitsInStock: number | null;
  unitsOnOrder: number | null;
  reorderLevel: number | null;
  discontinued: boolean;
}

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="container py-3" style="max-width: 500px;">
      <h4 class="mb-3">
        <i class="bi" [class.bi-pencil-square]="isEdit()" [class.bi-plus-circle]="!isEdit()"></i>
        {{ isEdit() ? '修改產品' : '新增產品' }}
      </h4>

      @if (store.alert()) {
        <div class="mb-2">
          <div [class]="'alert ' + (store.alert()!.type === 'success' ? 'alert-success' : 'alert-danger')">
            {{ store.alert()!.message }}
          </div>
        </div>
      }

      <form (ngSubmit)="handleSubmit()" class="d-flex flex-column gap-3">

        <!-- 產品名稱 -->
        <div>
          <label class="form-label">產品名稱 <span class="text-danger">*</span></label>
          <input type="text" class="form-control" name="productName"
            [ngModel]="form().productName"
            (ngModelChange)="setField('productName', $event)" />
          @if (errors()['productName']) {
            <div class="text-danger small">{{ errors()['productName']![0] }}</div>
          }
        </div>

        <!-- 安全 ID -->
        <div>
          <label class="form-label">安全 ID <span class="text-danger">*</span></label>
          <input type="text" class="form-control" name="securityID"
            [ngModel]="form().securityID"
            (ngModelChange)="setField('securityID', $event)" />
          <small class="form-text text-muted">格式: A123456789</small>
          @if (errors()['securityID']) {
            <div class="text-danger small">{{ errors()['securityID']![0] }}</div>
          }
        </div>

        <!-- 單價 -->
        <div>
          <label class="form-label">單價</label>
          <input type="number" step="0.01" class="form-control" name="unitPrice"
            [ngModel]="form().unitPrice"
            (ngModelChange)="setField('unitPrice', toNum($event))" />
          @if (errors()['unitPrice']) {
            <div class="text-danger small">{{ errors()['unitPrice']![0] }}</div>
          }
        </div>

        <!-- 庫存量 -->
        <div>
          <label class="form-label">庫存量</label>
          <input type="number" class="form-control" name="unitsInStock"
            [ngModel]="form().unitsInStock"
            (ngModelChange)="setField('unitsInStock', toNum($event))" />
          @if (errors()['unitsInStock']) {
            <div class="text-danger small">{{ errors()['unitsInStock']![0] }}</div>
          }
        </div>

        <!-- 訂購數量 -->
        <div>
          <label class="form-label">訂購數量</label>
          <input type="number" class="form-control" name="unitsOnOrder"
            [ngModel]="form().unitsOnOrder"
            (ngModelChange)="setField('unitsOnOrder', toNum($event))" />
          @if (errors()['unitsOnOrder']) {
            <div class="text-danger small">{{ errors()['unitsOnOrder']![0] }}</div>
          }
        </div>

        <!-- 補貨點 -->
        <div>
          <label class="form-label">補貨點</label>
          <input type="number" class="form-control" name="reorderLevel"
            [ngModel]="form().reorderLevel"
            (ngModelChange)="setField('reorderLevel', toNum($event))" />
          @if (errors()['reorderLevel']) {
            <div class="text-danger small">{{ errors()['reorderLevel']![0] }}</div>
          }
        </div>

        <!-- 停用 -->
        <div class="form-check">
          <input type="checkbox" class="form-check-input" id="discontinued" name="discontinued"
            [ngModel]="form().discontinued"
            (ngModelChange)="setField('discontinued', $event)" />
          <label class="form-check-label" for="discontinued">停用此產品</label>
        </div>

        <!-- 按鈕 -->
        <div class="d-flex gap-2">
          <button type="submit" class="btn btn-primary flex-grow-1">
            <i class="bi bi-check-circle me-1"></i> {{ isEdit() ? '更新' : '新增' }}
          </button>
          <a routerLink="/products" class="btn btn-secondary flex-grow-1">
            <i class="bi bi-x-circle me-1"></i> 取消
          </a>
        </div>

      </form>
    </div>
  `
})
export class ProductFormComponent implements OnInit {
  store = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  productId = signal<string | null>(null);
  isEdit = computed(() => !!this.productId());

  form = signal<ProductFormData>({
    productName: '',
    securityID: '',
    unitPrice: null,
    unitsInStock: null,
    unitsOnOrder: null,
    reorderLevel: null,
    discontinued: false,
  });

  errors = signal<FormErrors>({});

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.productId.set(id);
    if (id) {
      const product = await this.store.fetchProductById(id);
      if (product) {
        this.form.set({
          productName: product.productName ?? '',
          securityID: product.securityID ?? '',
          unitPrice: product.unitPrice ?? null,
          unitsInStock: product.unitsInStock ?? 0,
          unitsOnOrder: product.unitsOnOrder ?? 0,
          reorderLevel: product.reorderLevel ?? 0,
          discontinued: product.discontinued ?? false,
        });
      }
    }
  }

  setField<K extends keyof ProductFormData>(field: K, value: ProductFormData[K]) {
    this.form.update(f => ({ ...f, [field]: value }));
  }

  toNum(value: string | number | null): number | null {
    if (value === null || value === '') return null;
    const n = Number(value);
    return isNaN(n) ? null : n;
  }

  async handleSubmit() {
    const result = validateProduct(this.form(), this.isEdit());
    if (!result.success) {
      this.errors.set(result.errors ?? {});
      return;
    }
    this.errors.set({});
    try {
      const id = this.productId();
      if (id) {
        await this.store.updateProduct(id, this.form());
      } else {
        await this.store.addProduct(this.form());
        this.form.set({
          productName: '', securityID: '',
          unitPrice: null, unitsInStock: 0,
          unitsOnOrder: 0, reorderLevel: 0, discontinued: false,
        });
      }
      this.router.navigate(['/products']);
    } catch (error) {
      console.error('Submit error:', error);
    }
  }
}
