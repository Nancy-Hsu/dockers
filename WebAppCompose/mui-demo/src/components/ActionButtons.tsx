// src/components/ActionButtons.tsx
import { Button, Stack , ButtonGroup } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";


export default function ActionButtons() {
  return (
    <Stack direction="row" spacing={2}>
        <ButtonGroup>
      {/* 新增 */}
      <Button
        variant="contained"
        color="primary"
        startIcon={<AddIcon />}
      >
        新增
      </Button>


      {/* 修改 */}
      <Button
        variant="contained"
        color="warning"
        startIcon={<EditIcon />}
      >
        修改
      </Button>


      {/* 刪除 */}
      <Button
        variant="contained"
        color="error"
        startIcon={<DeleteIcon />}
      >
        刪除
      </Button>


      {/* 明細 */}
      <Button
        variant="outlined"
        color="info"
        startIcon={<InfoIcon />}
      >
        明細
      </Button>
      </ButtonGroup>
    </Stack>
  );
}
