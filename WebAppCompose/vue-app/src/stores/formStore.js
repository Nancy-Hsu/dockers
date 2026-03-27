// src/stores/formStore.js
import { defineStore } from "pinia";
import { z } from "zod";

// Zod 驗證規則
const schema = z.object({
  name: z.string().min(3, "名稱至少 3 個字元").max(20, "名稱不可超過 20 個字元"),
  age: z.number({ message: "年齡必須是數字" }).min(1, "年齡至少為 1").max(120, "年齡不可超過 120"),
});

export const useFormStore = defineStore("formStore", {
  state: () => ({
    formData: {
      name: "",
      age: 18,
    },
    errors: {},
  }),
  actions: {
    validate() {
      const result = schema.safeParse(this.formData);
      if (!result.success) {
        // 將 Zod 錯誤轉換成物件
        this.errors = result.error.flatten().fieldErrors;
        return false;
      }
      this.errors = {};
      return true;
    },
    submit() {
      if (this.validate()) {
        alert(JSON.stringify(this.formData, null, 2));
      }
    },
  },
});
