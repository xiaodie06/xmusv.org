# DNS 配置说明 / DNS Setup for xmusv.org

- 注册商与 DNS：**Squarespace Domains**（不更换 Nameservers）
- 网站托管：**GitHub Pages**
- Canonical（主域名）：`https://xmusv.org`；`www.xmusv.org` 由 GitHub Pages 自动 301 跳转到主域名
- 选择原因：Cloudflare Pages 要把根域名 `xmusv.org` 指向它，必须把 Nameservers 迁到 Cloudflare；GitHub Pages 只需在现有 DNS 中**添加**记录，不影响 Google Workspace。

## 1. 修改前：备份现有记录（必须）
1. 登录 Squarespace → Domains → xmusv.org → **DNS** (DNS Settings)。
2. 对整页截图，并把每条记录（Host、Type、Priority、Data）抄到下面的表格，提交到仓库 `docs/dns-backup-YYYY-MM-DD.md`（DNS 记录是公开信息，不含密码，可以提交）。

| Host | Type | Priority | Data | 用途 |
|---|---|---|---|---|
| | | | | |

## 2. 绝对不能删除或修改的记录
| 类型 | 典型内容 | 用途 |
|---|---|---|
| MX | `smtp.google.com` 或 `aspmx.l.google.com` 等 | Gmail 收信 |
| TXT @ | `google-site-verification=...` | Google 域名验证 |
| TXT @ | `v=spf1 include:_spf.google.com ~all` | SPF |
| TXT `google._domainkey` | `v=DKIM1; ...` | DKIM |
| TXT `_dmarc` | `v=DMARC1; ...` | DMARC |
| CNAME（如有） | 指向 `ghs.googlehosted.com` 等 | Google 服务 |

## 3. 需要添加的网站记录
| Host | Type | Data |
|---|---|---|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| @ | AAAA（可选） | 2606:50c0:8000::153 |
| @ | AAAA（可选） | 2606:50c0:8001::153 |
| @ | AAAA（可选） | 2606:50c0:8002::153 |
| @ | AAAA（可选） | 2606:50c0:8003::153 |
| www | CNAME | `<ORG>.github.io` |
| `_github-pages-challenge-<ORG>` | TXT | GitHub 组织 Settings → Pages 中给出的值 |

**唯一可能需要“替换”的情况：** 如果 `@` 或 `www` 目前已有 Squarespace 默认网站记录（例如指向 Squarespace 的 A 记录 `198.185.159.x / 198.49.23.x`，或 `www` CNAME 指向 `ext-cust.squarespace.com`），它们只服务于建站，与邮件无关；需要先删除这些**网站**记录，再添加上表记录。Squarespace 有时把它们归为一组 “Squarespace Defaults”，删除该组前请确认组内**没有** MX/TXT。做这一步前需理事会确认。

## 4. 验证
- DNS 生效通常 10 分钟到数小时。可用 https://dnschecker.org 查询 `xmusv.org` A 记录。
- GitHub 仓库 Settings → Pages 显示 “DNS check successful” 后，勾选 **Enforce HTTPS**（证书自动签发，可能需要最多 24 小时）。
- 检查：`https://xmusv.org`、`http://xmusv.org`、`https://www.xmusv.org` 都应最终打开 `https://xmusv.org/`。
- 再次确认 MX / TXT 记录与备份一致；发一封测试邮件确认收信正常。

## 5. 如果将来要迁移 Nameservers 到 Cloudflare
1. 在 Cloudflare 添加站点（Free），让它扫描现有记录；**逐条**与第 1 节备份核对，补齐缺失的 MX/TXT/DKIM/DMARC。
2. 邮件相关记录在 Cloudflare 中必须为 “DNS only”（灰云）。
3. 理事会书面确认后，再在 Squarespace 修改 Nameservers。
4. 迁移后 24 小时内测试收发邮件与网站访问。
