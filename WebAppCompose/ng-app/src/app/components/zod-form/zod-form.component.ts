import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ZodFormService } from '../../services/zod-form.service';

@Component({
  selector: 'app-zod-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="container py-3" style="max-width: 400px;">
      <h4 class="mb-3">Zod 驗證表單</h4>
      <form (ngSubmit)="onSubmit()" class="d-flex flex-column gap-3">

        <!-- 姓名 -->
        <div>
          <label class="form-label">姓名</label>
          <input type="text" class="form-control" name="name"
            [ngModel]="store.formData().name"
            (ngModelChange)="store.formData.update(f => ({ ...f, name: $event }))" />
          @if (store.errors().name) {
            <div class="text-danger small">{{ store.errors().name![0] }}</div>
          }
        </div>

        <!-- 年齡 -->
        <div>
          <label class="form-label">年齡</label>
          <input type="number" class="form-control" name="age"
            [ngModel]="store.formData().age"
            (ngModelChange)="store.formData.update(f => ({ ...f, age: +$event }))" />
          @if (store.errors().age) {
            <div class="text-danger small">{{ store.errors().age![0] }}</div>
          }
        </div>

        <!-- 送出 -->
        <button type="submit" class="btn btn-primary">
          <i class="bi bi-check-circle me-1"></i> 送出
        </button>

      </form>
    </div>
  `
})
export class ZodFormComponent {
  store = inject(ZodFormService);

  onSubmit() {
    this.store.submit();
  }
}
