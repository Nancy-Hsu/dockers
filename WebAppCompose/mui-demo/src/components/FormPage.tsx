// src/components/FormPage.tsx
import { useForm, FormProvider } from "react-hook-form";
import RHFTextField from "./RHFTextField";
import { Button } from "@mui/material";
import { useContext } from "react";
import { ThemeContext } from "../App2";


type FormValues = {
  name: string;
};


export default function FormPage() {
  const context = useContext(ThemeContext);
  const theme = context?.theme || 'light';
  
  const methods = useForm<FormValues>({
    defaultValues: {
      name: "",
    },
  });


  const onSubmit = (data: FormValues) => {
    console.log("表單送出：", data);
  };


  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        style={{ width: 300, display: "flex", flexDirection: "column", gap: 20 }}
      >
        <RHFTextField
          label="姓名"
          variant="outlined"
          fullWidth
          theme={theme as 'light' | 'dark'}
          // 驗證規則
          {...methods.register("name", {
            required: "姓名為必填欄位",
            minLength: {
              value: 2,
              message: "姓名至少需要 2 個字",
            },
          })}
        />


        <Button type="submit" variant="contained">
          送出
        </Button>
      </form>
    </FormProvider>
  );
}
