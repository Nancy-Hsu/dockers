// src/components/ZodForm.tsx
import { Box, Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


// -----------------------------
// Zod 驗證規則
// -----------------------------
const schema = z.object({
  name: z
    .string()
    .min(3, "名稱至少 3 個字元")
    .max(20, "名稱不可超過 20 個字元"),


  age: z
    .number({ message: "年齡必須是數字" })
    .min(1, "年齡至少為 1")
    .max(120, "年齡不可超過 120"),
});

// 使用 zod 定義的 schema 來推斷 TypeScript 類型
type FormData = z.infer<typeof schema>;


// -----------------------------
// React Hook Form + Zod
// -----------------------------
export default function ZodForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    /* 使用 zodResolver 來整合 Zod 驗證規則 */
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      age: 18,
    },
  });


  const onSubmit = (data: FormData) => {
    alert(JSON.stringify(data, null, 2));
  };


  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2, width: 300 }}
    >
      <TextField
        label="姓名"
        {...register("name")}
        error={!!errors.name}
        helperText={errors.name?.message}
      />

      <TextField
        label="年齡"
        type="number"
        {...register("age", { valueAsNumber: true })}
        error={!!errors.age}
        helperText={errors.age?.message}
      />

      <Button variant="contained" type="submit">
        送出
      </Button>
    </Box>
  );
}
