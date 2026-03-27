// src/pages/ProductFormPageCrud.tsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Grid,
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Alert,
  Breadcrumbs,
  Link as MuiLink,
  Snackbar,
} from "@mui/material";
import { ArrowBack, Save } from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import {
  createProduct,
  updateProduct,
  type ProductCreateDto,
  type ProductUpdateDto,
  getByIdforupdate,
} from "../api/useProductsApi";
import {
  ProductFormSchema,
  productFormDefaults,
  type ProductFormData,
} from "../schemas/productSchemas";


export default function ProductFormPageCrud() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    type: "success" | "error";
  }>({ open: false, message: "", type: "success" });

  const showSnackbar = (message: string, type: "success" | "error" = "success") => {
    setSnackbar({ open: true, message, type });
  };

  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };


  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(ProductFormSchema) as any,
    defaultValues: {
      ...productFormDefaults,
      discontinued: false,
    },
  });


  // -----------------------------
  // 編輯模式：載入資料
  // -----------------------------
  useEffect(() => {
    if (isEditMode && id) {
      const loadProduct = async () => {
        setLoading(true);
        const result = await getByIdforupdate(Number(id));


        if (result.success) {
          const product = result.data;
          reset({
            productName: product.productName || "",
            supplierID: product.supplierID,
            categoryID: product.categoryID,
            securityID: product.securityID || "",
            unitPrice: product.unitPrice,
            unitsInStock: product.unitsInStock,
            unitsOnOrder: product.unitsOnOrder,
            reorderLevel: product.reorderLevel,
            discontinued: product.discontinued,
          });
        } else {
          setError(result.error.message);
        }
        setLoading(false);
      };


      loadProduct();
    }
  }, [isEditMode, id, reset]);


  // -----------------------------
  // 送出表單
  // -----------------------------
  const onSubmit = async (data: ProductFormData) => {
    setError(null);


    let result;
    if (isEditMode) {
      const updateDto: ProductUpdateDto = {
        productID: Number(id),
        productName: data.productName,
        supplierID: data.supplierID,
        categoryID: data.categoryID,
        securityID: data.securityID,
        unitPrice: data.unitPrice,
        unitsInStock: data.unitsInStock,
        unitsOnOrder: data.unitsOnOrder,
        reorderLevel: data.reorderLevel,
        discontinued: data.discontinued,
      };
      result = await updateProduct(Number(id), updateDto);
    } else {
      const createDto: ProductCreateDto = {
        productName: data.productName,
        supplierID: data.supplierID,
        categoryID: data.categoryID,
        securityID: data.securityID,
        unitPrice: data.unitPrice,
        unitsInStock: data.unitsInStock,
        unitsOnOrder: data.unitsOnOrder,
        reorderLevel: data.reorderLevel,
        discontinued: data.discontinued,
      };
      result = await createProduct(createDto);
    }


    if (result.success) {
      const successMessage = isEditMode
        ? `成功更新產品: ${data.productName}`
        : `成功新增產品: ${data.productName}`;
      showSnackbar(successMessage, "success");
      
      // 延遲導航，讓用戶看到成功訊息
      setTimeout(() => {
        navigate("/products");
      }, 1500);
    } else {
      setError(result.error.message);
    }
  };


  return (
    <Box>
      {/* ----------------------------- */}
      {/* 麵包屑導航 */}
      {/* ----------------------------- */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <MuiLink component={Link} to="/" underline="hover" color="inherit">
          首頁
        </MuiLink>
        <MuiLink
          component={Link}
          to="/products"
          underline="hover"
          color="inherit"
        >
          產品列表
        </MuiLink>
        <Typography color="text.primary">
          {isEditMode ? `編輯產品 #${id}` : "新增產品"}
        </Typography>
      </Breadcrumbs>


      {/* ----------------------------- */}
      {/* 標題 */}
      {/* ----------------------------- */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/products")}
          variant="outlined"
        >
          返回
        </Button>
        <Typography variant="h4" component="h1">
          {isEditMode ? `編輯產品 #${id}` : "新增產品"}
        </Typography>
      </Box>


      {/* ----------------------------- */}
      {/* 錯誤訊息 */}
      {/* ----------------------------- */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}


      {/* ----------------------------- */}
      {/* 表單 */}
      {/* ----------------------------- */}
      <Paper elevation={3} sx={{ p: 4 }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={3}>
              {/* 產品名稱 */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="產品名稱"
                  required
                  {...register("productName")}
                  error={!!errors.productName}
                  helperText={errors.productName?.message}
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 安全ID */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="安全 ID"
                  required
                  placeholder="例: A123456789"
                  {...register("securityID")}
                  error={!!errors.securityID}
                  helperText={
                    errors.securityID?.message ||
                    "格式: 大寫字母 + 1或2 + 8位數字"
                  }
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 供應商ID */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="供應商 ID"
                  type="number"
                  {...register("supplierID", {
                    setValueAs: (v) => (v === "" ? null : parseInt(v, 10)),
                  })}
                  error={!!errors.supplierID}
                  helperText={errors.supplierID?.message}
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 類別ID */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="類別 ID"
                  type="number"
                  {...register("categoryID", {
                    setValueAs: (v) => (v === "" ? null : parseInt(v, 10)),
                  })}
                  error={!!errors.categoryID}
                  helperText={errors.categoryID?.message}
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 單價 */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="單價"
                  type="number"
                  inputProps={{ step: "0.01", min: 1, max: 100000 }}
                  {...register("unitPrice", {
                    setValueAs: (v) => (v === "" ? null : parseFloat(v)),
                  })}
                  error={!!errors.unitPrice}
                  helperText={errors.unitPrice?.message || "範圍: 1 ~ 100,000"}
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 庫存量 */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="庫存量"
                  type="number"
                  inputProps={{ min: 0, max: 32767 }}
                  {...register("unitsInStock", {
                    setValueAs: (v) => (v === "" ? null : parseInt(v, 10)),
                  })}
                  error={!!errors.unitsInStock}
                  helperText={
                    errors.unitsInStock?.message || "範圍: 0 ~ 32,767"
                  }
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 訂購量 */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="訂購量"
                  type="number"
                  inputProps={{ min: 0, max: 32767 }}
                  {...register("unitsOnOrder", {
                    setValueAs: (v) => (v === "" ? null : parseInt(v, 10)),
                  })}
                  error={!!errors.unitsOnOrder}
                  helperText={
                    errors.unitsOnOrder?.message || "範圍: 0 ~ 32,767"
                  }
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 再訂購點 */}
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="再訂購點"
                  type="number"
                  inputProps={{ min: 1, max: 32767 }}
                  {...register("reorderLevel", {
                    setValueAs: (v) => (v === "" ? null : parseInt(v, 10)),
                  })}
                  error={!!errors.reorderLevel}
                  helperText={
                    errors.reorderLevel?.message || "範圍: 1 ~ 32,767"
                  }
                  disabled={isSubmitting}
                />
              </Grid>


              {/* 已停產 */}
              <Grid size={{ xs: 12 }}>
                <Controller
                  name="discontinued"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      control={
                        <Checkbox
                          {...field}
                          checked={field.value}
                          disabled={isSubmitting}
                        />
                      }
                      label="已停產"
                    />
                  )}
                />
              </Grid>


              {/* 按鈕 */}
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}
                >
                  <Button
                    variant="outlined"
                    onClick={() => navigate("/products")}
                    disabled={isSubmitting}
                  >
                    取消
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                  >
                    重設
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<Save />}
                    disabled={isSubmitting}
                    size="large"
                  >
                    {isSubmitting
                      ? "處理中..."
                      : isEditMode
                      ? "更新產品"
                      : "新增產品"}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Paper>

      {/* ----------------------------- */}
      {/* Snackbar 通知 */}
      {/* ----------------------------- */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={closeSnackbar}
          severity={snackbar.type}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}


