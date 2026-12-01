# 島嶼文化創意設計系系網

以純 HTML、CSS、JavaScript 製作的響應式系網，含學生作品榮譽牆、作品類別篩選、年份篩選及關鍵字搜尋。網站不需要安裝套件或建置步驟。

## 本機預覽

直接用瀏覽器開啟 `index.html` 即可。

## 上傳至 GitHub

1. 在 GitHub 建立新的空白 repository。
2. 在本資料夾開啟終端機並執行：

```bash
git init
git add .
git commit -m "Build cultural design department website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

請將遠端網址中的帳號與 repository 名稱換成你建立的資料。

## 部署到 Render

1. 登入 Render，選擇 **New → Blueprint**，連結剛才的 GitHub repository。
2. Render 會讀取 `render.yaml` 並建立 Static Site。確認設定後按 **Apply**。
3. 部署完成後，Render 會提供 `onrender.com` 網址；之後推送到 `main` 會自動重新部署。

也可以在 Render 建立 **New → Static Site**，選擇 repository，將 **Build Command** 留空，**Publish Directory** 設為 `.`。

## 修改作品資料

作品資料放在 `app.js` 最上方的 `projects` 陣列。每筆作品可編輯標題、學生、年份、類別、獎項、圖片 ID 與搜尋關鍵字。圖片使用 Unsplash 圖片網址；正式上線時可以改成放在 repository 中的系上作品圖片。
