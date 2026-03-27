import { z } from 'zod';

export const productCreateSchema = z.object({
  productName: z.string()
    .min(8, '產品名稱最少 8 個字')
    .max(40, '產品名稱最多 40 個字'),
  securityID: z.string()
    .min(1, '安全 ID 不能為空')
    .regex(/^[A-Z][12][0-9]{8}$/, '安全 ID 格式不符 (例: A123456789)'),
  unitPrice: z.number()
    .min(1, '單價最少 1').max(100000, '單價最多 100000')
    .optional().nullable(),
  unitsInStock: z.number().int()
    .min(0, '庫存最少 0').max(32767, '庫存最多 32767')
    .optional().nullable(),
  unitsOnOrder: z.number().int()
    .min(0, '訂購數量最少 0').max(32767, '訂購數量最多 32767')
    .optional().nullable(),
  reorderLevel: z.number().int()
    .min(1, '補貨點最少 1').max(32767, '補貨點最多 32767')
    .optional().nullable(),
  discontinued: z.boolean().optional().default(false),
});

export const productUpdateSchema = z.object({
  productName: z.string()
    .min(8, '產品名稱最少 8 個字')
    .max(40, '產品名稱最多 40 個字'),
  securityID: z.string()
    .regex(/^[A-Z][12][0-9]{8}$/, '安全 ID 格式不符')
    .optional(),
  unitPrice: z.number()
    .min(1, '單價最少 1').max(100000, '單價最多 100000')
    .optional().nullable(),
  unitsInStock: z.number().int()
    .min(0, '庫存最少 0').max(32767, '庫存最多 32767')
    .optional().nullable(),
  unitsOnOrder: z.number().int()
    .min(0, '訂購數量最少 0').max(32767, '訂購數量最多 32767')
    .optional().nullable(),
  reorderLevel: z.number().int()
    .min(1, '補貨點最少 1').max(32767, '補貨點最多 32767')
    .optional().nullable(),
  discontinued: z.boolean().optional(),
});

export type FormErrors = Partial<Record<string, string[]>>;

export function validateProduct(
  data: object,
  isUpdate = false
): { success: boolean; data?: any; errors?: FormErrors } {
  const schema = isUpdate ? productUpdateSchema : productCreateSchema;
  try {
    const validData = schema.parse(data);
    return { success: true, data: validData };
  } catch (error: any) {
    const errors: FormErrors = {};
    if (error.issues) {
      error.issues.forEach((issue: any) => {
        const path = issue.path[0] as string;
        errors[path] = [issue.message];
      });
    }
    return { success: false, errors };
  }
}
