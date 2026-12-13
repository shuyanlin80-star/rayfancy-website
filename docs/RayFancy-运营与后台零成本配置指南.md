# RayFancy 官网外部后台零成本配置指南（P3 运营闭环）

本指南对应官网全量优化后的 **3 项零费用云端后台开关**（域名邮箱转发、免费访问统计、谷歌搜索收录后台）。全部免费，通常 15 分钟内可一次性配完。

---

## 1. 零成本开通品牌域名邮箱（如 `sales@rayfancy-pro.com` 与 `privacy@rayfancy-pro.com`）

目前网站默认收件箱为 `rayfancycn@gmail.com`，而隐私政策页提到了 `privacy@rayfancy-pro.com`。无需购买付费企业邮局，可直接用 **Cloudflare Email Routing** 免费把品牌邮箱收到的信转发到现有的 Gmail：

1. 登录 Cloudflare 控制台（如果域名 DNS 仍在万网 `hichina.com`，也可使用域名注册商自带的免费邮件转发，或将域名接入 Cloudflare DNS）。
2. 进入域名下的 **Email（电子邮件） → Email Routing（电子邮件路由）**。
3. 在 **Destination addresses（目标地址）** 中添加 `rayfancycn@gmail.com`，去 Gmail 点一下验证邮件。
4. 在 **Routing rules（路由规则）** 中新增两条免费转发规则：
   - `sales@rayfancy-pro.com` → 转发至 `rayfancycn@gmail.com`
   - `privacy@rayfancy-pro.com` → 转发至 `rayfancycn@gmail.com`
5. 验证能正常收到测试邮件后，告诉我一声，我一分钟内即可把全站对外展示邮箱切换为更显工厂实力的 `sales@rayfancy-pro.com`。

---

## 2. 零成本开启 Cloudflare Web Analytics（免 Cookie 弹窗看海外访客国家与热门产品）

网站代码已在 `scripts/ux-conversion.mjs` 中预留了免 Cookie 统计接入点（`RAYFANCY_CF_BEACON_TOKEN`）以及关键按钮的 `data-track-event` 标记：

1. 登录 Cloudflare 控制台 → 左侧菜单 **Analytics & Logs → Web Analytics**。
2. 点击 **Add a site**，输入 `www.rayfancy-pro.com`。
   - 如果该站点绑定在同一个 Cloudflare 账号下的 Pages 项目，勾选 **Automatic setup** 即可零代码自动生效！
   - 如果采用手动 Token 模式，复制它给出的 `token` 字符串，在 Cloudflare Pages 项目设置 → **Environment variables** 中添加构建变量 `RAYFANCY_CF_BEACON_TOKEN=你的token`，重新部署即可自动注入。

---

## 3. 绑定 Google Search Console 并提交站点地图（加速谷歌与 AI 搜索收录）

1. 用公司 Google 账号打开 <https://search.google.com/search-console>。
2. 选择左侧 **Domain（网域）** 模式，输入 `rayfancy-pro.com`，按提示在 DNS 控制台添加一条 `TXT` 验证记录。
3. 验证通过后，点左侧菜单 **Sitemaps（站点地图）**，填入：
   ```text
   https://www.rayfancy-pro.com/sitemap.xml
   ```
   点击提交即可。谷歌会自动抓取全部 8 个标准无后缀页面及结构化产品列表。
