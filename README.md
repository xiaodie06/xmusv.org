# xmusv.org — Xiamen University Alumni Association of Silicon Valley

Official website of **XIAMEN UNIVERSITY ALUMNI ASSOCIATION OF SILICON VALLEY（厦门大学硅谷校友会）**.

- Live site / 正式网址: https://xmusv.org (canonical; `www.xmusv.org` redirects here)
- Stack / 技术架构: [Astro](https://astro.build) static site → GitHub Pages (free, HTTPS)
- Languages / 语言: English (default, `/`) and Chinese (`/zh/`)
- No server, no database, no paid service. 无服务器、无数据库、无付费服务。

## 目录结构 / Project layout

```
content/                 ← 日常更新只需要改这里 / Editors only touch this folder
  site.yaml              组织名称、非营利身份、联系邮箱、社交媒体、Logo/照片路径
  pages/home.yaml        首页文字
  pages/about.yaml       关于我们（简介、使命、职能、历史）
  pages/join.yaml        加入我们
  events/*.yaml          每个活动一个文件（群贤会也在这里，series: qunxian）
  events/_TEMPLATE.yaml  活动模板
  board/*.yaml           每一届理事会一个文件
  board/_TEMPLATE.yaml   理事会模板
public/images/           照片、海报、Logo（site/ events/ board/）
src/                     页面模板与样式（开发者维护）
scripts/check-site.mjs   构建后自动检查：死链、占位文字
scripts/make-images.mjs  重新生成 favicon / 分享图（可选）
.github/workflows/       自动构建与发布
docs/                    DNS、备份恢复、域名续费说明
```

## 文档 / Documentation

| 文档 | 用途 |
|---|---|
| [WEBSITE_UPDATE_GUIDE.md](WEBSITE_UPDATE_GUIDE.md) | 非技术人员：如何发布活动、更新理事会、换照片 |
| [ADMIN_HANDOVER.md](ADMIN_HANDOVER.md) | 换届交接：账号、权限、清单 |
| [docs/DNS_SETUP.md](docs/DNS_SETUP.md) | 域名与 DNS 配置（含 Google Workspace 记录保护） |
| [docs/BACKUP_AND_RESTORE.md](docs/BACKUP_AND_RESTORE.md) | 备份与恢复 |
| [docs/DOMAIN_RENEWAL.md](docs/DOMAIN_RENEWAL.md) | 域名续费与管理 |
| [MATERIALS_NEEDED.md](MATERIALS_NEEDED.md) | 待补充的真实资料清单 |

## 本地开发 / Local development

Requires Node.js 20+.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # outputs dist/ and runs the site checks
npm run preview    # serve dist/ locally
```

## 发布 / Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the site,
runs the checks, and publishes to GitHub Pages. The workflow also runs daily so that
events automatically move from "Upcoming" to "Past" after their date.

If a build fails (e.g. a YAML typo or a broken image path), the live site is **not**
changed; the error appears in the repository's **Actions** tab.

## 内容原则 / Content principles

- 只发布经过确认的真实信息；不虚构历史、成员、数据、EIN 或联系方式。
- 没有真实内容的栏目自动隐藏（例如：未填写理事会文件时，“理事会”页面不会生成）。
- 未经本人同意，不公开个人电话、私人邮箱等信息。
- 活动照片仅使用真实活动照片。
- 不要把密码、API Key 或任何凭证提交到仓库。
