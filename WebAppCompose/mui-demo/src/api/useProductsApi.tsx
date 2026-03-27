// src/api/useProductsApi.tsx
import axios, { AxiosError } from "axios";

// ===== TypeScript Types from Swagger =====
export interface ProductReadDto {
  productID: number;
  productName: string | null;
  supplier: string | null;
  category: string | null;
  securityID: string | null;
  unitPrice: number | null;
}

export interface ProductCreateDto {
  productName: string; // required, 8-40 chars
  supplierID?: number | null;
  categoryID?: number | null;
  securityID: string; // required, pattern: ^[A-Z][12][0-9]{8}$
  unitPrice?: number | null; // 1-100000
  unitsInStock?: number | null; // 0-32767
  unitsOnOrder?: number | null; // 0-32767
  reorderLevel?: number | null; // 1-32767
  discontinued: boolean;
}

export interface ProductUpdateDto {
  productID: number;
  productName: string; // required, 8-40 chars
  supplierID?: number | null;
  categoryID?: number | null;
  securityID: string | null; // pattern: ^[A-Z][12][0-9]{8}$
  unitPrice?: number | null; // 1-100000
  unitsInStock?: number | null; // 0-32767
  unitsOnOrder?: number | null; // 0-32767
  reorderLevel?: number | null; // 1-32767
  discontinued: boolean;
}

// ===== API Response Types =====
export interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: {
    message: string;
    statusCode?: number;
    details?: unknown;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

// ===== Axios Instance Configuration =====
const apiClient = axios.create({

  baseURL: "http://host.docker.internal:8888",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ===== Error Handler =====
const handleApiError = (error: unknown): ApiErrorResponse => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; title?: string }>;


    if (axiosError.response) {
      const status = axiosError.response.status;
      const errorData = axiosError.response.data;


      // 統一錯誤處理（400 / 404 / 500）
      switch (status) {
        case 400:
          return {
            success: false,
            error: {
              message: errorData?.message || errorData?.title || "請求參數錯誤",
              statusCode: 400,
              details: errorData,
            },
          };
        case 404:
          return {
            success: false,
            error: {
              message: "找不到請求的資源",
              statusCode: 404,
              details: errorData,
            },
          };
        case 500:
          return {
            success: false,
            error: {
              message: "伺服器內部錯誤",
              statusCode: 500,
              details: errorData,
            },
          };
        default:
          return {
            success: false,
            error: {
              message: errorData?.message || `請求失敗 (${status})`,
              statusCode: status,
              details: errorData,
            },
          };
      }
    } else if (axiosError.request) {
      return {
        success: false,
        error: {
          message: "無法連接到伺服器",
          details: axiosError.message,
        },
      };
    }
  }


  return {
    success: false,
    error: {
      message: "未知錯誤",
      details: error,
    },
  };
};

// ===== CRUD API Methods =====

/**
 * GET /api/Products
 * 取得所有產品列表
 */
export const getAllProducts = async (): Promise<ApiResponse<ProductReadDto[]>> => {
  try {
    const response = await apiClient.get<ProductReadDto[]>("/Products/");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * GET /api/Products/{id}
 * 取得單一產品 (id: 1-1000)
 */
export const getProductById = async (id: number): Promise<ApiResponse<ProductReadDto>> => {
  try {
    if (id < 1 || id > 1000) {
      return {
        success: false,
        error: {
          message: "ID 必須在 1-1000 之間",
          statusCode: 400,
        },
      };
    }

    const response = await apiClient.get<ProductReadDto>(`/Products/${id}`);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * POST /api/Products
 * 建立新產品
 */
export const createProduct = async (
  product: ProductCreateDto
): Promise<ApiResponse<ProductReadDto>> => {
  try {
    const response = await apiClient.post<ProductReadDto>("/Products", product);
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * PUT /api/Products/{id}
 * 更新產品 (id: 1-1000)
 */
export const updateProduct = async (
  id: number,
  product: ProductUpdateDto
): Promise<ApiResponse<void>> => {
  try {
    if (id < 1 || id > 1000) {
      return {
        success: false,
        error: {
          message: "ID 必須在 1-1000 之間",
          statusCode: 400,
        },
      };
    }

    await apiClient.put(`/Products/${id}`, product);
    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * DELETE /api/Products/{id}
 * 刪除產品 (id: 1-1000)
 */
export const deleteProduct = async (id: number): Promise<ApiResponse<void>> => {
  try {
    if (id < 1 || id > 1000) {
      return {
        success: false,
        error: {
          message: "ID 必須在 1-1000 之間",
          statusCode: 400,
        },
      };
    }

    await apiClient.delete(`/Products/${id}`);
    return {
      success: true,
      data: undefined,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

//載入編輯資料
export const getByIdforupdate = async (id: number): Promise<ApiResponse<ProductUpdateDto>> => {
  try {
    if (id < 1 || id > 1000) {
      return {
        success: false,
        error: {
          message: "ID 必須在 1-1000 之間",
          statusCode: 400,
        },
      };
    }

    const response = await apiClient.get<ProductUpdateDto>(`/Products/ForUpdate/${id}`);
    return {
      success: true,
      data: response.data,
    };
    console.log(response.data);
  } catch (error) {
    return handleApiError(error);
  }
};

/**
 * GET /api/Products
 * 取得所有產品列表
 */
export const  getProductOrders = async (): Promise<ApiResponse<any[]>> => {
  try {
    const response = await apiClient.get<any[]>("/Products/ProductOrders");
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return handleApiError(error);
  }
};

// ===== Custom Hook (Optional) =====
export const useProductsApi = () => {
  return {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getByIdforupdate,
    getProductOrders,
  };
};

export default useProductsApi;
