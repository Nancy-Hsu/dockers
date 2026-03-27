// src/components/RHFTextField.tsx
import { TextField, type TextFieldProps } from "@mui/material";
import { useFormContext } from "react-hook-form";


type RHFTextFieldProps = TextFieldProps & {
  name: string;
  theme?: 'light' | 'dark';
};


export default function RHFTextField({ name, theme = 'light', ...props }: RHFTextFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();


  const fieldError = errors[name]?.message as string | undefined;


  return (
    <TextField
      {...props}
      {...register(name)}
      error={Boolean(fieldError)}
      helperText={fieldError}
            InputProps={{
        ...props.InputProps,
        style: {
          color: theme === 'light' ? '#000' : '#fff',
          ...props.InputProps?.style
        }
      }}
      InputLabelProps={{
        ...props.InputLabelProps,
        style: {
          color: theme === 'light' ? '#666' : '#ccc',
          ...props.InputLabelProps?.style
        }
      }}
      sx={{
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: theme === 'light' ? '#ccc' : '#666',
          },
          '&:hover fieldset': {
            borderColor: theme === 'light' ? '#1976d2' : '#90caf9',
          },
          '&.Mui-focused fieldset': {
            borderColor: theme === 'light' ? '#1976d2' : '#90caf9',
          },
        },
        '& .MuiFormHelperText-root': {
          color: theme === 'light' ? '#d32f2f' : '#f44336',
        },
        ...props.sx
      }}
    />
  );
}
