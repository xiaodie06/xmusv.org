# 网站内容更新指南 / Website Update Guide

本指南面向**不懂编程的理事会成员**。所有操作都可以在 GitHub 网页上完成，不需要安装任何软件。
修改提交后约 1–2 分钟，网站会自动更新。

> 前提：你已被加入 GitHub 组织并拥有本仓库的 **Write** 权限（见 ADMIN_HANDOVER.md）。

---

## 0. 基本操作：在 GitHub 网页上修改文件

1. 打开仓库页面，进入要修改的文件（例如 `content/site.yaml`）。
2. 点击右上角铅笔图标 ✏️ **Edit this file**。
3. 修改内容。
4. 点击绿色按钮 **Commit changes…**，在说明里简单写明改了什么（例如“新增 2027 新春联谊活动”），再点 **Commit changes**。
5. 进入仓库的 **Actions** 标签页，看到绿色 ✓ 表示发布成功；红色 ✗ 表示有错误，网站不会被改动（见第 7 节）。

**上传图片：** 进入目标文件夹（如 `public/images/events/`）→ **Add file** → **Upload files** → 拖入图片 → **Commit changes**。

### YAML 格式注意事项（最常见的错误）
- 缩进必须用**空格**，不能用 Tab；同一层级对齐。
- 冒号后面要有一个空格：`date: 2027-01-01`。
- 含有冒号、`#` 或以特殊符号开头的文字，用英文双引号包起来：`time: "7:00–9:00 PM"`。
- 多段文字使用 `|`，下面的每一行都要比上一层多缩进两格。
- 留空写成 `""`，网站上就不会显示这一项。

---

## 1. 发布新活动

1. 打开 `content/events/_TEMPLATE.yaml`，复制全部内容。
2. 在 `content/events/` 中点击 **Add file → Create new file**。
3. 文件名格式：`YYYY-MM-DD-简短英文名.yaml`，例如 `2027-02-06-lunar-new-year-gala.yaml`。
   - **文件名就是网址**：`https://xmusv.org/events/2027-02-06-lunar-new-year-gala/`
   - 只用小写英文字母、数字和连字符 `-`；不要以 `_` 开头（以 `_` 开头的文件会被忽略）。
4. 粘贴模板，填写内容，提交。

字段说明：

| 字段 | 说明 |
|---|---|
| `date` | 活动日期 `YYYY-MM-DD`。日期过后，活动会自动从“近期活动”移到“往期活动”（每日自动重建）。|
| `time` / `timezone` | 显示的时间与时区 |
| `type` | `lecture` 讲座、`networking` 交流、`social` 联谊、`volunteer` 志愿、`cultural` 文化、`other` 其他 |
| `series` / `series_number` | 群贤会填 `qunxian` 和讲次数字，会自动出现在“群贤会”栏目 |
| `format` | `online` 线上、`in-person` 线下、`hybrid` 混合 |
| `title` `summary` `description` | 中英文分别填写；若某语言留空，会显示另一种语言 |
| `speakers` / `moderators` | 嘉宾与主持人，`name` 中英文分别填写 |
| `registration.url` | Eventbrite、Google Forms、Zoom 等报名链接；留空则显示“报名链接将在本页面公布” |
| `poster` | 海报路径，如 `/images/events/2027-02-06-lunar-new-year-gala/poster.jpg` |
| `photos` | 活动结束后上传的**真实**照片 |
| `published` | 改为 `false` 可暂时隐藏该活动 |

### 活动结束后补充照片
1. 将照片上传到 `public/images/events/<活动文件名>/`（建议宽度 1600px 以内、单张 < 500KB，可用 squoosh.app 压缩）。
2. 在活动文件中填写：
   ```yaml
   photos:
     - src: /images/events/2027-02-06-lunar-new-year-gala/photo-1.jpg
       caption: { en: "Alumni at the gala", zh: "联谊会现场" }
   ```
3. 公开含有人物的照片前，请确认参与者知情、无人反对。

### 群贤会（Qunxian Forum）
群贤会讲座与普通活动使用同一种文件，只需加上：
```yaml
type: lecture
series: qunxian
series_number: 17
```
它会自动出现在：首页“群贤会”板块、群贤会页面的“下一讲”和“历届讲座”表格、活动列表。
**历届讲座只录入有真实资料的期次**，不要补写不确定的内容。

---

## 2. 更新理事会（换届）

理事会页面在第一次添加理事会文件后才会出现在网站导航中。

**新一届理事会上任时：**
1. 打开上一届文件（如 `content/board/2025-2027.yaml`），把 `current: true` 改为 `current: false` → 它自动进入“历届理事会”档案。
2. 复制 `content/board/_TEMPLATE.yaml`，新建 `content/board/2027-2029.yaml`，`current: true`。
3. 照片上传到 `public/images/board/2027-2029/`（建议竖版 4:5，至少 600×750px）。
4. `role` 可选：`president` 会长、`vice-president` 副会长、`secretary` 秘书、`treasurer` 财务、`director` 理事、`other` 其他（可用 `role_label` 自定义名称）。网站会按职务自动排序。

**隐私：** 只填写本人同意公开的信息。**不要**填写手机号、私人邮箱、住址。

---

## 3. 修改组织信息、联系方式、社交媒体

都在 `content/site.yaml`：
- `contact.email`：只填写**目前能正常收信**的邮箱。Google Workspace 激活并测试 `info@xmusv.org` 收信正常后，再改成它。
- `social`：经确认的社交媒体账号。
- `join.membership_form_url` / `volunteer_form_url`：入会和志愿者表单链接。
- `nonprofit`：注册州、501(c)(3) 状态、EIN —— **只有在有正式文件确认后**才填写。

## 4. 修改页面文字
- 首页：`content/pages/home.yaml`
- 关于我们（简介、使命宣言、主要职能、发展历史、与母校关系）：`content/pages/about.yaml`
  - `history` 历史时间线和 `network` 校友网络为空时自动隐藏，补充**经确认的**资料后自动显示。
- 加入我们：`content/pages/join.yaml`

## 5. 更换 Logo 与照片
1. 上传到 `public/images/site/`。
2. 在 `content/site.yaml` 的 `images` 下填写路径，例如 `logo: "/images/site/logo.svg"`。
   - `hero`：首页主视觉（横版，≥ 2000px 宽，文字左侧会叠加深蓝色遮罩）
   - `campus`：厦大校园照片（关于我们页面）
   - `bay_area`：湾区/硅谷风景
3. 请只使用校友会拥有版权或已获授权的照片，并在 `*_caption` / `hero_credit` 中注明摄影者。
4. 更换 Logo 后，可请技术志愿者运行 `node scripts/make-images.mjs` 更新浏览器图标和分享图（可选）。

## 6. 发布前检查清单
- [ ] 中英文都已填写（或确认可以只显示一种语言）
- [ ] 日期、时间、时区正确
- [ ] 报名链接可以打开，且不需要特殊权限
- [ ] 没有个人手机号、私人邮箱
- [ ] 图片已压缩，文件名只含英文/数字/连字符
- [ ] 提交后在 Actions 页面看到绿色 ✓，并打开网站确认

## 7. 出错了怎么办？
- **Actions 显示红色 ✗**：点进去查看错误。常见原因：
  - `YAML format error in content/events/xxx.yaml` → 该文件缩进或引号有误。
  - `broken internal link /images/...` → 图片路径写错或图片未上传（注意大小写）。
  - `contains banned placeholder text` → 文字中有 “Coming Soon / TODO / 敬请期待” 等占位词，请改为真实内容。
- 出错时线上网站**保持原样**，不会被破坏。修正文件后再次提交即可。
- 需要撤销：在文件页面点 **History**，找到之前的版本复制回来；或请管理员使用 `git revert`（见 docs/BACKUP_AND_RESTORE.md）。
