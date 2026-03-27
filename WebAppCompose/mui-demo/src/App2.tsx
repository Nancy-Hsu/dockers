// src/App2.tsx
import { useState, useEffect, useContext, createContext } from 'react';
import { Card, Typography, IconButton, TextField } from '@mui/material';
import { Brightness4, Brightness7, Add, Remove } from '@mui/icons-material';
import FormPage from './components/FormPage';

// 建立 Theme Context
interface ThemeContextType {
  theme: string;
  setTheme: (theme: string) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 主體組件:Context 使用
function MainComponent() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('MainComponent must be used within ThemeContext.Provider');
  const { theme, setTheme } = context;
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [data, setData] = useState<{ title: string } | null>(null);

  // 模擬 API 請求
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

// 切換主題
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <Card
      style={{
        padding: '20px',
        margin: '20px auto',
        maxWidth: '400px',
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
      }}
    >
      {/* 主題切換 */}
      <Typography variant="h5" gutterBottom>
        主題：{theme === 'light' ? '亮色' : '暗色'}
      </Typography>
      <IconButton onClick={toggleTheme} color="primary">
        {theme === 'light' ? <Brightness4 /> : <Brightness7 />}
      </IconButton>

      {/* 計數器 */}
      <Typography variant="h6" style={{ marginTop: '20px' }}>
        計數器：{count}
      </Typography>
      <IconButton onClick={() => setCount(count + 1)} color="primary">
        <Add />
      </IconButton>
      <IconButton onClick={() => setCount(count - 1)} color="secondary">
        <Remove />
      </IconButton>

      {/* 輸入框 */}
      <TextField
        label="輸入文字"
        variant="outlined"
        fullWidth
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ marginTop: '20px' }}
        InputProps={{
          style: { color: theme === 'light' ? '#000' : '#fff' }
        }}
        InputLabelProps={{
          style: { color: theme === 'light' ? '#666' : '#ccc' }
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
        }}
      />
      <Typography variant="body1" style={{ marginTop: '10px' }}>
        你輸入的內容：{inputValue}
      </Typography>

      {/* API 資料顯示 */}
      <Typography variant="body2" style={{ marginTop: '20px' }}>
        {data ? `API 標題：${data.title}` : '載入中...'}
      </Typography>

     <fieldset>
        <legend>RHF 的 register</legend>
        <FormPage />
      </fieldset>
    </Card>
  );
}

function App2() {
  const [theme, setTheme] = useState('light');


  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <MainComponent />
    </ThemeContext.Provider>
  );
}


export default App2;


