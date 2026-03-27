import { Injectable, signal } from '@angular/core';
import { z } from 'zod';

const schema = z.object({
  name: z.string()
    .min(3, '名稱至少 3 個字元')
    .max(20, '名稱不可超過 20 個字元'),
  age: z.number({ message: '年齡必須是數字' })
    .min(1, '年齡至少為 1')
    .max(120, '年齡不可超過 120'),
});

export type ZodFormErrors = Partial<Record<keyof z.infer<typeof schema>, string[]>>;

@Injectable({ providedIn: 'root' })
export class ZodFormService {
  formData = signal({ name: '', age: 18 });
  errors = signal<ZodFormErrors>({});

  validate(): boolean {
    const result = schema.safeParse(this.formData());
    if (!result.success) {
      this.errors.set(result.error.flatten().fieldErrors as ZodFormErrors);
      return false;
    }
    this.errors.set({});
    return true;
  }

  submit() {
    if (this.validate()) {
      alert(JSON.stringify(this.formData(), null, 2));
    }
  }
}
