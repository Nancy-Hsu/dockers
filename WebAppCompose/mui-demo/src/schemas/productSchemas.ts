// src/schemas/productSchemas.ts
import { z } from "zod";

// ===== ProductReadDto Schema =====
export const ProductReadDtoSchema = z.object({
  productID: z.number().int(),
  productName: z.string().nullable(),
  supplier: z.string().nullable(),
  category: z.string().nullable(),
  securityID: z.string().nullable(),
  unitPrice: z.number().nullable(),
});

export type ProductReadDto = z.infer<typeof ProductReadDtoSchema>;

// ===== ProductCreateDto Schema =====
export const ProductCreateDtoSchema = z.object({
  productName: z
    .string()
    .min(8, "產品名稱至少需要 8 個字元")
    .max(40, "產品名稱最多 40 個字元"),

  supplierID: z
    .number()
    .int("供應商 ID 必須是整數")
    .nullable()
    .optional(),

  categoryID: z
    .number()
    .int("類別 ID 必須是整數")
    .nullable()
    .optional(),

  securityID: z
    .string()
    .min(1, "安全 ID 不可為空")
    .regex(/^[A-Z][12][0-9]{8}$/, "安全 ID 格式錯誤：必須是大寫字母開頭，第二位是 1 或 2，後接 8 位數字"),

  unitPrice: z
    .number()
    .min(1, "單價至少為 1")
    .max(100000, "單價最多為 100000")
    .nullable()
    .optional(),

  unitsInStock: z
    .number()
    .int("庫存量必須是整數")
    .min(0, "庫存量不能為負")
    .max(32767, "庫存量最多為 32767")
    .nullable()
    .optional(),

  unitsOnOrder: z
    .number()
    .int("訂購量必須是整數")
    .min(0, "訂購量不能為負")
    .max(32767, "訂購量最多為 32767")
    .nullable()
    .optional(),

  reorderLevel: z
    .number()
    .int("再訂購水準必須是整數")
    .min(1, "再訂購水準至少為 1")
    .max(32767, "再訂購水準最多為 32767")
    .nullable()
    .optional(),

  discontinued: z.boolean().default(false),
});

export type ProductCreateDto = z.infer<typeof ProductCreateDtoSchema>;

// ===== ProductUpdateDto Schema =====
export const ProductUpdateDtoSchema = z.object({
  productID: z.number().int(),
  
  productName: z
    .string()
    .min(8, "產品名稱至少需要 8 個字元")
    .max(40, "產品名稱最多 40 個字元"),

  supplierID: z
    .number()
    .int("供應商 ID 必須是整數")
    .nullable()
    .optional(),

  categoryID: z
    .number()
    .int("類別 ID 必須是整數")
    .nullable()
    .optional(),

  securityID: z
    .string()
    .regex(/^[A-Z][12][0-9]{8}$/, "安全 ID 格式錯誤：必須是大寫字母開頭，第二位是 1 或 2，後接 8 位數字")
    .nullable()
    .optional(),

  unitPrice: z
    .number()
    .min(1, "單價至少為 1")
    .max(100000, "單價最多為 100000")
    .nullable()
    .optional(),

  unitsInStock: z
    .number()
    .int("庫存量必須是整數")
    .min(0, "庫存量不能為負")
    .max(32767, "庫存量最多為 32767")
    .nullable()
    .optional(),

  unitsOnOrder: z
    .number()
    .int("訂購量必須是整數")
    .min(0, "訂購量不能為負")
    .max(32767, "訂購量最多為 32767")
    .nullable()
    .optional(),

  reorderLevel: z
    .number()
    .int("再訂購水準必須是整數")
    .min(1, "再訂購水準至少為 1")
    .max(32767, "再訂購水準最多為 32767")
    .nullable()
    .optional(),

  discontinued: z.boolean(),
});

export type ProductUpdateDto = z.infer<typeof ProductUpdateDtoSchema>;

// ===== Form Schema (for React Hook Form) =====
export const ProductFormSchema = z.object({
  productName: z
    .string()
    .min(8, "產品名稱至少需要 8 個字元")
    .max(40, "產品名稱最多 40 個字元"),

  supplierID: z
    .number()
    .int("供應商 ID 必須是整數")
    .nullable()
    .optional(),

  categoryID: z
    .number()
    .int("類別 ID 必須是整數")
    .nullable()
    .optional(),

  securityID: z
    .string()
    .min(1, "安全 ID 不可為空")
    .regex(/^[A-Z][12][0-9]{8}$/, "安全 ID 格式：大寫字母 + 1或2 + 8位數字"),

  unitPrice: z
    .number()
    .min(1, "單價至少為 1")
    .max(100000, "單價最多為 100000")
    .nullable()
    .optional(),

  unitsInStock: z
    .number()
    .int("庫存量必須是整數")
    .min(0, "庫存量不能為負")
    .max(32767, "庫存量最多為 32767")
    .nullable()
    .optional(),

  unitsOnOrder: z
    .number()
    .int("訂購量必須是整數")
    .min(0, "訂購量不能為負")
    .max(32767, "訂購量最多為 32767")
    .nullable()
    .optional(),

  reorderLevel: z
    .number()
    .int("再訂購水準必須是整數")
    .min(1, "再訂購水準至少為 1")
    .max(32767, "再訂購水準最多為 32767")
    .nullable()
    .optional(),

  discontinued: z.boolean().default(false),
});

export type ProductFormData = z.infer<typeof ProductFormSchema>;

// ===== Default Values =====
export const productFormDefaults: ProductFormData = {
  productName: "",
  supplierID: null,
  categoryID: null,
  securityID: "",
  unitPrice: null,
  unitsInStock: 0,
  unitsOnOrder: 0,
  reorderLevel: 1,
  discontinued: false,
};
