# 备份与恢复 / Backup & Restore

## 网站内容
- **Git 本身就是完整备份**：每次修改都有历史版本，可随时回退。仓库托管在 GitHub 组织中，不依赖任何个人电脑。
- 额外备份（建议每届至少一次、换届时必做）：仓库首页 **Code → Download ZIP**，保存到校友会共享云盘（Workspace 激活后可用 Google 共享云端硬盘）。
- 原始高清照片另存于共享云盘；网站中只放压缩版。

## 恢复
| 情况 | 做法 |
|---|---|
| 某次修改改错了 | 打开该文件 → **History** → 复制旧版本内容回来提交；或技术志愿者执行 `git revert <commit>` 并推送 |
| 网站显示异常 | 仓库 **Actions** → 选择最近一次成功的 “Build and deploy website” → **Re-run all jobs** |
| 仓库被误删 | GitHub 组织 Owner 可在 90 天内于组织 Settings → Repositories → Deleted repositories 恢复 |
| GitHub 账号全部丢失 | 用 ZIP 备份在新组织下新建仓库并上传，按 ADMIN_HANDOVER.md 第 4 节重新配置 Pages 和 DNS |
| 想换托管平台 | 运行 `npm ci && npm run build`，把 `dist/` 上传到任一静态托管（Cloudflare Pages、Netlify 等） |

## DNS
- 每次修改 DNS 前，按 DNS_SETUP.md 第 1 节导出并提交 `docs/dns-backup-YYYY-MM-DD.md`。
