# RayFancy 网站管理交接文档

> 核查日期：2026-12-12（北京时间）  
> 交接对象：网站日常管理人、内容维护人及技术维护人  
> 状态标记：**已核实**＝本次从代码或公开网站确认；**待后台核实**＝需要账号权限才能确认；**待业务确认**＝需要品牌/销售负责人确认。

## 1. 先看这页：接手范围与当前状态

RayFancy 官网是面向海外采购客户的英文展示网站，主要承载产品介绍、公司与应用场景说明，以及邮件、WhatsApp 和网站表单询盘。当前公开网址为 <https://www.rayfancy-pro.com/>。网站不是在线商城，没有购物车或会员后台。页面由本仓库的构建脚本生成，再由静态托管服务提供访问；询盘表单另用 Cloudflare Pages Functions 处理。

| 事项 | 当前核查结果 | 接手人要确认什么 |
| --- | --- | --- |
| 公开网站 | **已核实**：首页和 `/products`、`/about`、`/projects`、`/quality`、`/resources`、`/contact`、`/privacy` 均返回 HTTP 200 | 用电脑和手机看实际排版、图片及链接 |
| 代码仓库 | **已核实**：本地 `origin` 为 `git@github.com:shuyanlin80-star/rayfancy-website.git`，分支 `main`；2026-12-12 本地与远程 `main` 均指向 `9bd8222` | 确认 GitHub 仓库所有者、接手人权限和分支保护 |
| 发布链路 | **代码/文档可见**：构建命令 `npm run build`，输出 `dist/`；项目资料按 Cloudflare Pages + GitHub 设计 | **待后台核实**：Pages 项目名称、生产分支、构建命令、输出目录、最近一次部署及是否自动部署 |
| 域名 | **已核实**：`www.rayfancy-pro.com` 的 CNAME 指向 `rayfancy-website.pages.dev`；域名 NS 为 `dns13.hichina.com`、`dns14.hichina.com` | **待后台核实**：域名注册商、持有人、到期日、续费方式、根域名跳转和 DNS 操作权限。NS 不能证明注册商是谁 |
| 表单接口 | **已核实**：`GET /api/inquiry` 返回 HTTP 200 和公开的 Turnstile 配置；代码要求人机验证并先存 D1，再尝试发邮件 | **待后台核实**：D1 绑定、邮件服务配置、近期真实投递；本次没有提交测试询盘 |
| 搜索入口 | **已核实**：`/robots.txt`、`/sitemap.xml` 和 `/llms.txt` 可访问 | **待后台核实**：Search Console/统计工具归属、索引与访问数据 |
| 费用 | **待后台核实**：本地看不到实际账单 | 清点域名、Cloudflare、Resend 及其他账号的套餐、续费和付款人 |

**交接边界：**本文件记录网站及操作方式，不包含密码、API 密钥、客户询盘原文。账号应由原持有人在对应平台邀请接手人，并分别完成双重验证和权限确认。不要把密钥写入仓库或本文件。

## 2. 接手人第一天要拿到的权限

以下表格请交接双方填写。先给接手人独立账号，不共享原管理人的登录密码。

| 系统/资产 | 用途 | 已知信息 | 现持有人/接手人/交接状态 |
| --- | --- | --- | --- |
| 域名注册商账号 | 域名续费、所有权 | 注册商和到期日**待后台核实** | 待填写 |
| DNS 管理账号 | 解析记录、域名验证 | 当前 NS 为 `dns13/14.hichina.com`；控制台归属**待后台核实** | 待填写 |
| Cloudflare 账号及 Pages 项目 | 网站部署、域名绑定、环境变量、日志 | `www` 指向 `rayfancy-website.pages.dev`；实际项目设置**待后台核实** | 待填写 |
| Cloudflare D1 数据库 | 保存网站询盘 | 代码要求 Pages 绑定名为 `DB`；实际数据库名称和备份**待后台核实** | 待填写 |
| Cloudflare Turnstile | 表单防机器人 | 网站接口当前能返回公开站点密钥；管理权限**待后台核实** | 待填写 |
| GitHub 仓库 | 网站代码和版本记录 | <https://github.com/shuyanlin80-star/rayfancy-website> | 待填写 |
| Resend 账号 | 发送询盘通知邮件 | 代码使用 Resend API；发送域名、额度及账单**待后台核实** | 待填写 |
| 收件邮箱 | 接收/回复询盘 | 代码默认 `rayfancycn@gmail.com`；实际通知收件人可能由环境变量覆盖 | 待填写 |
| WhatsApp 号码 | 客户直接联系 | 代码配置 3 个号码，见第 5 节 | 待业务确认负责人 |
| Google Search Console/统计工具 | 搜索与流量数据 | 本仓库未找到可确认的统计配置；账号归属**待后台核实** | 待填写 |
| 素材与产品资料 | 图片、参数、证书、目录 | 仓库有站点图片；原始素材和授权凭据**待业务确认** | 待填写 |

权限交接时逐项记录：平台、账号邮箱、授权角色、双重验证是否可用、恢复方式、账单归属、接手人实际登录结果。确认接手人可正常管理后，再由原持有人决定是否移除旧权限；不要在交接未验收前撤掉唯一管理员。

## 3. 网站的组成与文件位置

本地项目路径：`/Users/lzk/AI/RFCweb`。以下路径均相对项目根目录。

| 路径 | 作用 | 维护提醒 |
| --- | --- | --- |
| `scripts/build-site.mjs` | 读取 Stitch 页面模板，替换品牌、文案、链接、图片，生成最终页面、SEO 文件和站点地图 | **主要编辑入口之一**；文件较长，修改后必须运行检查并看预览 |
| `src/stitch/home/code.html` | 当前首页的设计模板 | 首页源模板；最终上线文件由构建脚本生成 |
| `src/stitch/base/**/code.html` | 产品、关于、联系等页面模板 | 对应关系见下表 |
| `src/stitch/pages/**/code.html` | 项目、质量、资源页面模板 | 原设计输出，改动后检查构建脚本的替换逻辑 |
| `src/styles/site.css`、`src/scripts/site.js` | 仓库中的较早期样式和交互文件 | **当前构建脚本未引用这两个文件**；不能把它们当作现网页面的直接编辑入口 |
| `public/assets/brand/`、`public/assets/fonts/` | Logo、二维码和字体资源 | 替换前保留原件并确认使用授权 |
| `public/assets/products/`、`public/assets/company/` | 产品、场景和公司图片 | 构建脚本会使用这些路径；不要只改文件名而不改引用 |
| `public/assets/optimized/` | 压缩后的站点图片 | 构建脚本优先使用优化图，避免页面加载原图 |
| `data/products.json` | 13 条产品资料记录 | **当前构建脚本未读取此文件**；只改这里不会自动更新现有产品页面 |
| `functions/api/inquiry.js` | Cloudflare Pages 表单接口 | 验证、入库、邮件通知逻辑；发布前须验收表单 |
| `migrations/0001_create_inquiries.sql` | D1 询盘表结构 | 新环境初始化使用；不要在已有库上盲目重建 |
| `docs/cloudflare-inquiry-setup.md` | 询盘服务原始配置说明 | 说明的是配置方法，不能替代后台现状核查 |
| `dist/` | 构建结果 | 被 Git 忽略；可重新生成，**不是编辑源文件的位置** |
| `outputs/`、`.seo-workbench/` | 本地研究或检查输出 | 目前未跟踪，是否作为交接材料由原负责人确认 |

页面模板对应关系：

| 网址 | 输出文件 | 源模板 |
| --- | --- | --- |
| `/` | `index.html` | `src/stitch/home/code.html` |
| `/products` | `products.html` | `src/stitch/base/our_collections_tradition_hardware/code.html` |
| `/about` | `about.html` | `src/stitch/base/our_story_tradition_hardware/code.html` |
| `/contact` | `contact.html` | `src/stitch/base/contact_us_tradition_hardware/code.html` |
| `/projects` | `projects.html` | `src/stitch/pages/rayfancy_global_projects_case_studies/code.html` |
| `/quality` | `quality.html` | `src/stitch/pages/rayfancy_quality_compliance_standards/code.html` |
| `/resources` | `resources.html` | `src/stitch/pages/rayfancy_technical_resource_center/code.html` |
| `/privacy` | `privacy.html` | 由 `scripts/build-site.mjs` 生成 |

构建脚本同时为内页生成 `/page.html` 和 `/page/` 两种文件路径；站点地图和首选网址使用不带 `.html` 的地址。改链接时尽量沿用这一地址形式。`public/downloads/rfc-catalog-placeholder.txt` 是占位文件，不应向客户表述为可下载的正式产品目录。

## 4. 日常更新与发布流程

### 4.1 内容变更前

1. 由业务负责人提供已确认的产品名称、型号、图片、参数、适用市场和可公开的证明材料；在需求单记录批准人和日期。
2. 更新前检查 `git status --short`，看是否有他人的未提交修改。当前仓库已有未提交内容，见第 8 节。
3. 建议新建 `codex/` 前缀的工作分支，或按团队现有 Git 流程处理；把每次改动控制在相关页面和资源内。

### 4.2 本地修改与预览

本项目无第三方前端依赖。需要 Node.js 和 Python 3；Node.js 的准确版本尚未在项目中固定，接手时应记录能成功构建的版本。

```bash
cd /Users/lzk/AI/RFCweb
npm run check
npm run build
npm run preview
```

在浏览器打开 `http://localhost:4173/`。`npm run check` 只检查生成逻辑，不写 `dist/`；`npm run build` 会**删除并重建**本地 `dist/`，因此不要把需保留的手工文件放在 `dist/` 中。预览时至少检查首页、改动页面、手机宽度、图片、导航、邮件/WhatsApp 链接及联系页。`npm run preview` 只是静态预览，不能模拟 Cloudflare 的 `/api/inquiry` 后端。

产品相关更新要特别注意：当前产品总览是 Stitch 模板和构建脚本生成的页面，`data/products.json` 尚未接入构建流程。改 `data/products.json` 后，需要另行修改页面生成逻辑或模板，并在预览中确认内容确实变化。

### 4.3 上线与回退

1. 由具备权限的人核对改动、运行本地检查并预览。
2. 在 Cloudflare Pages 后台核实生产分支、构建命令、输出目录和环境变量；项目资料预期为 `npm run build` → `dist/`，但本次无法查看后台设置。
3. 按仓库流程提交并发布；**先在 Pages 后台确认本次部署成功、来源提交号与公开站点一致**，再宣告上线。不能只凭 GitHub 推送成功认定网站已更新。
4. 上线后逐页做抽查，并按第 7 节验收询盘。
5. 如需回退，优先使用 Pages 已验证的历史成功部署或把代码恢复到明确的上一个提交后重新部署；先记录当前部署号和故障现象。不要直接清空仓库或数据库。

## 5. 客户联系与询盘处理

代码中配置的公开联系资料：`rayfancycn@gmail.com`、`+86 18357812915`、`+86 17867941987`、`+86 18815021960`，地址为 `Binhai Industrial Zone, Wenzhou, Zhejiang, China`。**这些是代码里的展示值，不等于已经验证每位联系人仍负责网站询盘。**更换前由销售负责人确认，也要检查所有页面、邮件通知收件人及隐私政策中的联系信息。

联系页表单提交到 `POST /api/inquiry`，要求姓名、邮箱、留言，并收集公司、询盘类型、国家/地区、预计数量、意向产品及来源页面。当前代码处理顺序：

1. 客户完成 Cloudflare Turnstile 人机验证。
2. 函数校验字段，将询盘写入绑定名 `DB` 的 Cloudflare D1 数据库的 `inquiries` 表。
3. 函数尝试通过 Resend 发送通知邮件；默认收件人是 `rayfancycn@gmail.com`，但环境变量 `INQUIRY_TO_EMAIL` 可覆盖。
4. 邮件失败时，如果 D1 已写入，接口仍可能返回 `ok: true`、`emailSent: false`。因此**不能只看页面成功提示，也不能只看邮箱**；需要检查 D1 记录及邮件服务日志。

上线环境需要核查的绑定和变量名称：`DB`、`TURNSTILE_SITE_KEY`、`TURNSTILE_SECRET_KEY`、`RESEND_API_KEY`、`INQUIRY_TO_EMAIL`、`INQUIRY_FROM_EMAIL`。这里只列名称，不记录值。`INQUIRY_FROM_EMAIL` 应使用已在 Resend 验证的发件域名。若后续更换域名，需要同步核查 Turnstile 允许的域名、Pages 自定义域、邮件域名与 DNS。

建议明确一名销售负责人每天查看收件箱和 D1 新记录，记录回复时间、负责人、处理状态和客户下一步；客户数据只在获授权的系统中流转。网站仓库不应存放导出的询盘或邮件附件。若出现客户称“已提交但没收到回复”，先按提交时间在 D1 查记录，再查 Resend 投递状态、垃圾邮件和收件邮箱规则。

## 6. 内容、图片与合规审核

- 网站面向海外 B2B 采购。产品参数、认证、测试、供应能力、工厂关系、案例、客户评价、样品和交期等对外说法，必须由业务负责人提供可对应到具体型号或项目的证据，再更新页面。
- `projects` 页的具体项目叙述、`quality` 页的认证/测试表述、`resources` 页的文件可提供范围，需要逐项核对。2026-10-28 的本地 SEO 研究曾把这些列为待核实项，研究建议本身不等于公开发布批准。
- 产品图片、工厂图片和 Logo 要确认来源、使用授权、是否与描述的型号/工序相符。不要把不同产品的图片组合成同一型号证据。
- 新增/更换图片时，保持路径和文件名一致，运行构建并检查页面视觉与加载速度。不要直接覆盖整批 `public/assets/`。
- 如使用 `npm run optimize:images`，先查看 `scripts/optimize-site-images.mjs` 的输入/输出，再在独立分支运行并核对差异。
- 隐私政策在 `/privacy`，更改数据收集、第三方服务或删除请求处理方式时同步审阅；本交接文档不替代法律审查。

## 7. 接手验收清单

### 网站与部署

- [ ] 接手人可独立登录 GitHub、Cloudflare Pages、DNS 控制台，能看到正确项目与权限。
- [ ] 核对域名注册人、到期时间、自动续费和付款方式；保留 DNS 记录备份。
- [ ] 核对 Pages 生产分支、构建命令、输出目录、最近成功部署号及回退入口。
- [ ] 首页及 7 个内页在桌面和手机上正常显示；导航、图片、邮件和 WhatsApp 按钮可用。
- [ ] `robots.txt`、`sitemap.xml`、HTTPS 正常；首选网址与实际域名一致。

### 询盘

- [ ] 核对 D1 数据库确实绑定为 `DB`，`inquiries` 表存在，接手人有合适的查看/备份权限。
- [ ] 核对 Turnstile 站点域名、Pages 环境变量、Resend 发件域名和实际收件人。
- [ ] 在双方约定的时间，用明确标记的测试姓名和测试邮箱提交**一条**受控询盘；确认页面成功、D1 新记录、Resend 投递结果和收件箱到达，随后按既定数据处理方式标注/清理测试记录。
- [ ] 演练邮件投递失败时从 D1 找回询盘的处理方法，并确认谁负责每天查看。

### 内容与业务

- [ ] 销售负责人核对邮箱、3 个 WhatsApp 号码、地址和对外回复人。
- [ ] 核对产品型号/参数/证书、项目案例、图片授权及资源下载说法。
- [ ] 确认网站改动申请、内容审批、发布、故障响应的负责人和替补人。

交接记录：交出人 ______；接收人 ______；交接日期 ______；未完成事项及负责人 ______；双方确认 ______。

## 8. 本次核查发现的未完成项与注意事项

1. **本地存在未提交改动。**截至 2026-12-12，`scripts/build-site.mjs` 有未提交修改（搜索描述、首选网址、产品买家指南、`llms.txt` 等），`.seo-workbench/` 和 `outputs/` 未被 Git 跟踪。本次只新增本交接文档，没有整理、提交或覆盖这些改动。接手前由原负责人决定哪些内容要验收并纳入版本。线上能访问部分相似内容，**不能据此证明线上版本与本地文件或 GitHub `main` 完全一致**。
2. **Cloudflare 后台未核查。**公开 DNS 与响应表明 `www` 关联 Pages，但实际项目设置、D1 库、环境变量、账单、部署权限和日志，必须由有权限的人在后台核对。
3. **表单未做真实提交。**本次只读检查 `/api/inquiry` 可访问，不能由此推断 D1 入库和邮件通知正常，也不能推断当前询盘数量。
4. **产品 JSON 尚未接入页面。**`data/products.json` 有 13 条记录，但构建脚本没有读取它；不要承诺“改表即可自动上新”。
5. **旧 SOP 有历史阶段描述。**`docs/RFCweb-website-build-sop.md` 保留了建站初期的规划，接手管理应以当前代码、Cloudflare 后台和本文件的核查状态为准。

## 9. 常见故障排查

| 现象 | 先查什么 | 处理原则 |
| --- | --- | --- |
| 网站打不开 | Pages 部署状态、自定义域、DNS、HTTPS 证书、Cloudflare 状态页 | 先保存故障时间和截图，再按变更记录回溯 |
| 更新后线上没变化 | Pages 最近部署号、生产分支、构建日志、浏览器缓存 | 确认发布的是目标提交，别重复盲目推送 |
| 页面缺图/布局错 | 本地预览、浏览器网络请求、图片路径、优化图输出 | 修复源文件，重新构建，不在 `dist/` 手工补丁 |
| 表单打不开验证 | `GET /api/inquiry`、Turnstile 域名与站点密钥、浏览器控制台 | 不在前端写入密钥；提供邮箱作为备用联系入口 |
| 表单成功但没邮件 | D1 记录、Resend 日志、`emailSent`、收件邮箱 | D1 可能已有客户信息，先安排人工跟进 |
| 邮件有通知但找不到数据 | D1 项目/环境、绑定名、表结构和查询权限 | 不在生产库直接做破坏性修改 |
| 搜索结果旧或无结果 | `robots.txt`、站点地图、首选网址、Search Console | 搜索收录需要时间；先核实页面可抓取和平台反馈 |

## 10. 交接完成后的固定维护节奏

- **每天：**查看询盘收件箱和 D1 新记录，分配负责人；发现通知失败及时补救。
- **每周：**抽查首页、联系页和关键产品页，查看 Pages 部署失败与表单错误。
- **每月：**核对域名及服务账单、备份与恢复方式、网站联系资料、失效链接和图片。
- **每次发布：**保留需求来源、业务批准、提交号、部署号、上线前后截图及回退点。

相关项目文档：`docs/cloudflare-inquiry-setup.md`、`docs/RFCweb-website-build-sop.md`。如需把这份文件发给外部代运营，先由原负责人确认是否可以披露仓库地址、账号归属、联系人号码及内部路径。
