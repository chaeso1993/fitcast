// src/app.html(앱 본문, Claude 아티팩트 미리보기와 같은 파일)을 감싸서 public/index.html 생성
const fs = require("fs");
let app = fs.readFileSync(__dirname + "/src/app.html", "utf8");
app = app.replace(/^<title>.*<\/title>\n/, "").replace(/^<meta name="claude:viewport-fit-sides"[^>]*>\n/m, "");
const head = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Fitcast</title>
<meta name="description" content="Fitcast · 날씨로 고르는 내 옷장, 코디, 코디 캘린더">
<meta name="theme-color" content="#f1f4f5" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#131b20" media="(prefers-color-scheme: dark)">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Fitcast">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>
:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
body{margin:0}
img{max-width:100%}
[hidden]{display:none!important}
</style>
</head>
<body>
`;
const tail = `
<script>
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
// 오래 안 써도 브라우저가 데이터를 지우지 않도록 요청
navigator.storage?.persist?.().catch(() => {});
</script>
</body>
</html>
`;
fs.writeFileSync(__dirname + "/public/index.html", head + app + tail);
console.log("public/index.html 생성 완료");
