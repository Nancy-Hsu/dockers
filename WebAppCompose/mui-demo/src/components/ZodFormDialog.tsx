// src/components/ZodFormWithDialog.tsx
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


// -----------------------------
// Zod Schema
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


type FormData = z.infer<typeof schema>;


// -----------------------------
// Component
// -----------------------------
export default function ZodFormWithDialog() {
  const [open, setOpen] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      age: 18,
    },
  });


  const onSubmit = (data: FormData) => {
    setSubmittedData(data);
    setOpen(true);
  };


  return (
    <>
      {/* ----------------------------- */}
      {/* 表單 */}
      {/* ----------------------------- */}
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


      {/* ----------------------------- */}
      {/* MUI Dialog 顯示結果 */}
      {/* ----------------------------- */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>送出結果</DialogTitle>


        <DialogContent>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </DialogContent>


        <DialogActions>
          <Button onClick={() => setOpen(false)}>關閉</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
