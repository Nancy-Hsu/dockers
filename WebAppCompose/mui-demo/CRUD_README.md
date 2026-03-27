# 產品管理系統 - 完整 CRUD 實作

## 📋 專案說明

這是一個完整的產品管理系統，整合了以下技術：
- ✅ AXIOS API 整合 (參考 Swagger.json)
- ✅ Zod Schema 驗證
- ✅ React Hook Form 表單處理
- ✅ MUI DataTable (參考 DataTablePro.tsx)
- ✅ Snackbar 通知系統 + Undo 復原功能
- ✅ 統一錯誤處理 (400/404/500)
- ✅ AppBar + React Router 導航 (參考 App4.tsx)

## 📁 檔案結構

```
src/
├── api/
│   └── useProductsApi.tsx          # AXIOS API (CRUD 方法)
├── schemas/
│   └── productSchemas.ts           # Zod 驗證 Schema
├── components/
│   └── ProductTableCrud.tsx        # DataTable + CRUD + Undo
├── pages/
│   └── ProductFormPageCrud.tsx     # React Hook Form 表單
├── App5.tsx                        # 主應用程式 (AppBar + Router)
└── main.tsx                        # 入口檔案
```

## 🚀 功能特點

### 1. AXIOS API (useProductsApi.tsx)
- ✅ GET /api/Products - 取得所有產品
- ✅ GET /api/Products/{id} - 取得單一產品
- ✅ POST /api/Products - 新增產品
- ✅ PUT /api/Products/{id} - 更新產品
- ✅ DELETE /api/Products/{id} - 刪除產品
- ✅ 統一錯誤處理 (400/404/500)
- ✅ TypeScript 型別完整定義

### 2. Zod Schema (productSchemas.ts)
- ✅ ProductReadDto - 讀取資料驗證
- ✅ ProductCreateDto - 新增資料驗證
- ✅ ProductUpdateDto - 更新資料驗證
- ✅ ProductFormSchema - React Hook Form 表單驗證
- ✅ 完整的欄位規則 (min/max/regex/nullable)

### 3. ProductTableCrud (DataTable)
- ✅ 搜尋功能 (多欄位)
- ✅ 排序功能 (所有欄位)
- ✅ 分頁功能
- ✅ 選取功能 (單選/全選)
- ✅ CRUD 操作 (新增/編輯/刪除)
- ✅ Snackbar 通知
- ✅ **Undo 復原功能** (刪除後可復原)
- ✅ Loading 狀態
- ✅ 錯誤處理

### 4. ProductFormPageCrud (表單)
- ✅ React Hook Form 整合
- ✅ Zod 驗證整合
- ✅ 新增/編輯模式
- ✅ 麵包屑導航
- ✅ 即時驗證錯誤顯示
- ✅ Loading 狀態
- ✅ 返回按鈕

### 5. App5 (主應用)
- ✅ AppBar 導航列
- ✅ React Router 路由
- ✅ 響應式設計 (桌面/手機)
- ✅ Drawer 側邊選單
- ✅ 首頁
- ✅ Footer
- ✅ 404 頁面

## 📝 使用範例

### API 使用
```typescript
import { getAllProducts, createProduct, updateProduct, deleteProduct } from './api/useProductsApi';

// 取得所有產品
const result = await getAllProducts();
if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error.message);
}

// 新增產品
const newProduct = {
  productName: "測試產品",
  securityID: "A123456789",
  discontinued: false
};
const createResult = await createProduct(newProduct);
```

### Form 使用
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ProductFormSchema } from './schemas/productSchemas';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(ProductFormSchema)
});
```

## 🎯 路由配置

| 路徑 | 元件 | 說明 |
|------|------|------|
| `/` | HomePage | 首頁 |
| `/products` | ProductTableCrud | 產品列表 (DataTable) |
| `/products/create` | ProductFormPageCrud | 新增產品表單 |
| `/products/edit/:id` | ProductFormPageCrud | 編輯產品表單 |

## 🔧 API 配置

修改 `src/api/useProductsApi.tsx` 中的 baseURL：
```typescript
const apiClient = axios.create({
  baseURL: "http://localhost:5019/api",  // 修改為你的 API URL
  timeout: 10000,
});
```

## 📦 依賴套件

需要安裝以下套件：
```bash
npm install axios
npm install zod
npm install react-hook-form @hookform/resolvers
npm install react-router-dom
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
```

## 🎨 Snackbar + Undo 功能

刪除產品時會顯示 Snackbar，並提供「復原」按鈕：
```typescript
showSnackbar(
  `已刪除產品: ${product.productName}`,
  "info",
  async () => {
    // Undo 邏輯：重新新增產品
    const undoResult = await createProduct(backupData);
    if (undoResult.success) {
      showSnackbar("已復原刪除操作", "success");
    }
  }
);
```

## 🛡️ 錯誤處理

API 統一錯誤處理：
- **400** - 請求參數錯誤
- **404** - 找不到請求的資源
- **500** - 伺服器內部錯誤
- 網路錯誤 - 無法連接到伺服器

## 🚀 執行專案

```bash
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 確保後端 API 運行在 http://localhost:5019
```

## 📸 功能截圖說明

1. **首頁** - 顯示歡迎訊息和功能特點
2. **產品列表** - DataTable 顯示所有產品，支援搜尋、排序、分頁、CRUD
3. **新增產品** - 表單驗證，即時錯誤提示
4. **編輯產品** - 載入現有資料，更新功能
5. **Snackbar** - 操作回饋，支援 Undo

## 🎓 技術重點

1. **TypeScript** - 完整型別安全
2. **錯誤處理** - 統一的錯誤訊息格式
3. **驗證** - Zod Schema 前端驗證
4. **狀態管理** - React Hooks (useState, useEffect, useMemo)
5. **路由** - React Router v6
6. **UI 框架** - Material-UI
7. **表單處理** - React Hook Form
8. **API 整合** - Axios

## 📚 參考文件

- [Swagger.json](src/api/swagger.json) - API 規格
- [DataTablePro.tsx](src/components/DataTablePro.tsx) - DataTable 範例
- [App4.tsx](src/App4.tsx) - AppBar + Router 範例

---

**作者**: AI Assistant  
**日期**: 2026-01-20  
**版本**: 1.0.0
