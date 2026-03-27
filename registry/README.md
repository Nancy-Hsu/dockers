# Private Docker Registry


使用 Docker Compose 部署私有 Docker Registry，並附帶 Web 管理介面。


---


## 目錄結構


```
Registry/
├── docker-compose.yml
└── README.md
```


---


## 服務說明


### `registry`


| 項目 | 值 |
|---|---|
| Image | `registry:2` |
| Container 名稱 | `registry` |
| Port | `5000:5000` |
| 資料儲存 | `registry-data` (named volume) |


官方 Docker Registry，提供 image 的 push / pull API。


---


### `registry-ui`


| 項目 | 值 |
|---|---|
| Image | `joxit/docker-registry-ui:latest` |
| Container 名稱 | `registry-ui` |
| Port | `8090:80` |
| Web UI | http://localhost:8090 |


輕量化的 Registry Web 管理介面，可瀏覽所有 repository 與 tag。


---


## Named Volume


| Volume 名稱 | 說明 |
|---|---|
| `registry-data` | 儲存所有推送的 image 資料，容器刪除後仍保留 |


---


## 啟動與停止


```powershell
# 啟動
docker-compose up -d


# 查看狀態
docker-compose ps


# 查看日誌
docker logs -f registry


# 停止（保留資料）
docker-compose down


# 停止並刪除所有資料
docker-compose down -v
```


---


## Image 操作


### 推送 Image 到私有 Registry


```powershell
# 為本地 image 加上私有 Registry 的 tag
docker tag <image>:<tag> localhost:5000/<image>:<tag>


# 推送
docker push localhost:5000/<image>:<tag>
```


### 從私有 Registry 拉取 Image


```powershell
docker pull localhost:5000/<image>:<tag>
```


### 範例


```powershell
docker tag nginx:latest localhost:5000/nginx:latest
docker push localhost:5000/nginx:latest
docker pull localhost:5000/nginx:latest
```


---


## 跨主機使用


若其他主機需要使用此 Registry，預設 Docker 只允許 HTTPS，需在目標主機的 Docker 設定中加入 insecure-registries。


> ⚠️ **若出現以下錯誤，代表尚未設定 insecure-registries：**
> ```
> http: server gave HTTP response to HTTPS client
> ```


**Docker Desktop（Windows）— 建議方式：**


1. 點擊系統匣 Docker Desktop 圖示
2. 進入 **Settings → Docker Engine**
3. 在 JSON 編輯器中加入 `insecure-registries`：


```json
{
  "insecure-registries": ["10.0.1.41:5000"]
}
```


4. 點擊 **Apply & Restart** 等待 Docker 重新啟動完成
5. 重新執行 `docker pull 10.0.1.41:5000/<image>:<tag>`


**Docker Engine（Linux）：**


編輯 `/etc/docker/daemon.json`：


```json
{
  "insecure-registries": ["10.0.1.41:5000"]
}
```


重啟 Docker：`sudo systemctl restart docker`


### 驗證設定是否生效


```powershell
docker info | Select-String "insecure"
```


應看到：
```
Insecure Registries:
  10.0.1.41:5000
```


> ✅ 設定完成後即可正常 push / pull：
> ```powershell
> docker pull 10.0.1.41:5000/counter-image:latest
> ```


---


## Docker Desktop 重啟（PowerShell）


```powershell
# 停止 Docker Desktop
Stop-Process -Name "Docker Desktop" -Force
Start-Sleep -Seconds 5


# 重新啟動 Docker Desktop
Start-Process "C:\Program Files\Docker\Docker\Docker Desktop.exe"
```


或重啟 Docker 服務（需要系統管理員權限）：


```powershell
Restart-Service -Name "com.docker.service" -Force
```


---


## 跨主機操作範例（Registry IP: 10.0.1.41）


```powershell
# 推送
docker tag <image>:<tag> 10.0.1.41:5000/<image>:<tag>
docker push 10.0.1.41:5000/<image>:<tag>


# 拉取
docker pull 10.0.1.41:5000/<image>:<tag>
```


---


## 注意事項


- 預設 Registry **無身份驗證**，請勿直接暴露於公網，建議搭配防火牆或 reverse proxy（如 Nginx）加上 Basic Auth。
- `docker-compose down -v` 會刪除 `registry-data` volume，所有已推送的 image 將永久遺失。


