# 無我夢中。

祝野（Semiaris）的美工作品集与委托页面。纯静态网页，不需要构建，任何静态托管平台都可以直接使用。

| 文件 | 内容 |
| --- | --- |
| `content/site.json` | 作品、名称、价格、状态、所需内容 |
| `img/` | 图片 |
| `index.html` `app.js` `style.css` | 页面结构、动效、样式 |
| `.pages.yml` | 手机后台 Pages CMS 的配置 |

本地预览：在本目录运行 `python3 -m http.server`，打开 <http://localhost:8000>。

更换图片时，请清空该作品的图宽和图高，页面会按新图比例显示。

## 网站更新

`main` 分支每次有改动，`.github/workflows/deploy.yml` 会自动把网站更新到 <https://wuwo-mengzhong.surge.sh>。需要在仓库的 Settings → Secrets and variables → Actions 里设置 `SURGE_TOKEN`。
