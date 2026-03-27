// src/components/InfoCard.tsx
import { useEffect, useState } from "react";
import { Card, CardContent, CardActions, Button, Typography } from "@mui/material";




export default function InfoCard() {
  const [post, setPost] = useState<{ title: string; body: string } | null>(null);


  // 取得 API 資料
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((err) => console.error("載入失敗", err));
  }, []);




  return (
    <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
      <CardContent>
        <Typography variant="h5" component="div">
          {post ? post.title : "載入中..."}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {post ? post.body : "請稍候，正在載入資料..."}
        </Typography>
      </CardContent>




      <CardActions>
        <Button size="small">了解更多</Button>
        <Button size="small">分享</Button>
      </CardActions>
    </Card>
  );
}
