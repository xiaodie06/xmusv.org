# 管理员交接手册 / Admin Handover

网站的所有资产都应属于**校友会组织**，而不是某个人。每次换届按本手册交接。

## 1. 资产清单（请在交接时填写“负责人”列，勿写密码）

| 资产 | 位置 | 所有者 | 当前负责人 |
|---|---|---|---|
| 代码仓库 | GitHub 组织 `<ORG>`，仓库 `<ORG>/xmusv.org` | GitHub 组织（非个人） | |
| 网站托管 | 同一仓库的 GitHub Pages（Settings → Pages） | 随仓库 | |
| 域名 xmusv.org | Squarespace Domains（通过 Google Workspace 流程购买） | 校友会 | |
| DNS | Squarespace Domains → DNS Settings | 校友会 | |
| Google Workspace / Google for Nonprofits | admin.google.com | 校友会 | |
| 外部报名表单（Google Forms / Eventbrite 等） | 见 content/site.yaml、各活动文件 | 校友会账号 | |

## 2. 权限原则
- **至少 2 名**现任理事为 GitHub 组织 **Owner**；其他内容维护者给仓库 **Write** 权限即可。
- 域名注册账号、Google Admin 也至少有 **2 名**管理员；登录邮箱优先使用组织邮箱（Workspace 激活后，如 `admin@xmusv.org`），而非个人邮箱。
- 所有管理员开启两步验证（2FA）。
- 密码和恢复码保存在理事会共同管理的密码管理器中（如 Bitwarden 免费组织版），**不得**写入仓库、聊天记录或共享文档。

## 3. 换届交接清单
**新一届上任 2 周内：**
- [ ] 卸任管理员将新任 2 名理事加为 GitHub 组织 Owner（GitHub → 组织 → People → Invite member → Role: Owner）
- [ ] 新任理事接受邀请并开启 2FA
- [ ] Squarespace Domains：添加新任理事为域名管理员（Domain → Permissions），确认续费付款方式和到期日（见 docs/DOMAIN_RENEWAL.md）
- [ ] Google Admin：添加新任超级管理员
- [ ] 外部表单/Eventbrite 账号：转移所有权或添加新管理员
- [ ] 更新理事会文件（WEBSITE_UPDATE_GUIDE.md 第 2 节）
- [ ] 确认 `content/site.yaml` 中的联系邮箱有人在收
- [ ] 在本文件第 1 节更新“当前负责人”并提交
- [ ] 确认新管理员能成功完成一次内容修改并在 Actions 看到绿色 ✓
- [ ] 最后再移除卸任人员的权限（不要早于上一步）

## 4. 首次设置（一次性）
1. 用校友会的公共邮箱注册 GitHub 组织（Free 计划）：github.com → Your organizations → New organization。
2. 在组织下创建**公开**仓库（GitHub Pages 免费版需要公开仓库；仓库内不含任何敏感信息）。
3. 推送代码后：仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
4. Settings → Pages → Custom domain 填写 `xmusv.org`，保存；DNS 生效后勾选 **Enforce HTTPS**。
5. 组织 Settings → Pages → **Add a domain** 验证 `xmusv.org`（添加一条 TXT 记录，防止他人冒用域名）。
6. 按 docs/DNS_SETUP.md 配置 DNS。

## 4a. 过渡期：仓库暂存于个人账号
首次上线时仓库位于个人账号 `xiaodie06/xmusv.org`。建立校友会 GitHub 组织后应尽快转移：
1. 仓库 Settings → 最下方 **Transfer ownership** → 选择组织。
2. 组织下仓库 Settings → Pages：确认 Custom domain 仍为 `xmusv.org`（如被清空则重新填写），勾选 Enforce HTTPS。
3. DNS 中 `www` 的 CNAME 由 `xiaodie06.github.io` 改为 `<组织名>.github.io`（四条 A 记录不变）。
4. 在组织 Settings → Pages 重新验证域名；个人账号下的域名验证可删除。
5. 更新本文件第 1 节资产清单。

## 5. 技术说明（给技术志愿者）
- Astro 5 静态站点；内容在 `content/`（YAML），模板在 `src/views/`，路由在 `src/pages/`（`/zh/` 为中文）。
- `src/lib/content.ts` 负责读取和校验内容；`src/lib/i18n.ts` 为界面文字。
- “近期/往期”在构建时按太平洋时间判断，GitHub Actions 每日自动重建一次。
- 构建后 `scripts/check-site.mjs` 检查死链和占位文字，失败则不发布。
- 依赖版本已锁定（package-lock.json）。升级时运行 `npm run build` 并检查页面。

## 6. 备选托管：Cloudflare Pages
如未来将域名 DNS 迁到 Cloudflare（需完整迁移所有 Workspace 记录，见 DNS_SETUP.md 第 5 节），可改用 Cloudflare Pages：
连接 GitHub 仓库，Build command `npm run build`，Output `dist`，Node 22。此时可停用 GitHub Pages。
