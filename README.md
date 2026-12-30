# 無我夢中。

祝野（Semiaris）的美工作品集与委托页面。纯静态网页。`node scripts/build.mjs`（需先安装 sharp）会生成 `dist/`，可放到任何静态托管平台。

| 文件 | 内容 |
| --- | --- |
| `content/site.json` | 作品、名称、价格、状态、所需内容 |
| `img/` | 图片 |
| `index.html` `app.js` `style.css` | 页面结构、动效、样式 |
| `.pages.yml` | 手机后台 Pages CMS 的配置 |

本地预览：在本目录运行 `python3 -m http.server`，打开 <http://localhost:8000>。

换图或加图时，图宽和图高不用填，更新网站时会自动计算并生成缩略图。

## 网站更新

`main` 分支每次有改动，`.github/workflows/deploy.yml` 会自动把网站更新到 <https://wuwo-mengzhong.surge.sh>。需要在仓库的 Settings → Secrets and variables → Actions 里设置 `SURGE_TOKEN`。

GitHub 网页由 `.github/workflows/pages.yml` 发布到 <https://semiaris0404.github.io/wuwo-mengzhong/>，需要在 Settings → Pages 里把 Source 设为 GitHub Actions。
