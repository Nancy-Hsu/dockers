// src/components/NameInput.tsx
import { useState } from "react";
import TextField from "@mui/material/TextField";


export default function NameInput() {
  const [name, setName] = useState("");
   // 簡單驗證：空字串 → 顯示錯誤
   const isError = name.trim() === "";
   

  return (
    <div style={{ width: 300 }}>
      <TextField
        label="姓名"
        variant="outlined"
        fullWidth
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={isError}
        helperText={isError ? "姓名不能為空" : " "}
      />
    </div>
  );
}
