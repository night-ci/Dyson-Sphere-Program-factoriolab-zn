# 戴森球计划量化计算器

基于 [FactorioLab](https://github.com/factoriolab/factoriolab) 改造的 **戴森球计划（Dyson Sphere Program）** 专用量化计算器，简体中文版。

本仓库是在上游 FactorioLab 基础上的二次开发版本：只保留戴森球计划的数据与计算入口，重新设计了太空主题界面，并补全了物品、配方、科技、升级和界面文案的中文翻译。

## 本仓库相对上游的主要修改

### 1. 只保留戴森球计划

- 删除了 `public/data` 下 31 个非戴森球计划数据集，只保留 `public/data/dsp`
- 数据集注册表只保留 `dsp`，默认入口改为 `/dsp`
- 移除顶栏、设置面板和启动页中的游戏切换入口
- 旧的 `/factorio/list`、`/satisfactory/list` 等地址会自动回退到 `/dsp`
- 未知的旧数据集地址同样会重定向到 `/dsp`，避免访问不存在的计算器

### 2. 重新设计界面

- 新增深空渐变背景、青色星系强调色和玻璃拟态面板
- 重做启动页：戴森球图标、轨道环、数据统计卡片和中文操作面板
- 重做顶栏品牌区，显示“戴森球计划 · 量化计算器”
- 优化侧栏、目标面板、标签页、表格和按钮的视觉层次
- 默认使用深色主题，仍可在偏好设置中切换浅色主题
- 适配桌面端和移动端布局

主要样式集中在 `src/styles/design.css`，启动页为 `src/app/landing/`，顶栏为 `src/app/main/header/`。

### 3. 补全物品与配方中文名称

- 物品数据 **489 / 489** 全部有中文名称
- 配方数据 **496 / 496** 全部有中文名称
- 补齐了原数据中缺失的 31 个物品和 156 条配方
- 修正了原有错误翻译，例如机枪弹箱、电磁武器效果、结构强化等
- 支持黑雾（Dark Fog）内容：负熵熔炉、重组式制造台、自演化研究站、战场分析基站、弹药、无人机等
- 支持后续版本内容：全息信标、黑雾引力透镜等
- 中文名称参考游戏内置简体中文本地化、[戴森球计划 BWIKI](https://wiki.biligame.com/dsp/) 和 [DSP Wiki](https://dsp-wiki.com/)

物品与配方翻译位于 `public/data/dsp/i18n/zh.json`。数据本身仍保留英文原始名称，界面根据当前语言加载对应翻译。

### 4. 全面汉化界面

- 补全了 170+ 条界面中文文案，当前中文翻译文件与英文键集合完全对齐
- 默认使用简体中文，并在代码中强制使用中文语言包
- 移除了语言切换下拉框
- 页面标题、HTML 描述、PWA `manifest`、版本号和导出文件名提示均已中文化
- 页面标题会跟随目标物品变化，例如“铁块 | 戴森球计划量化计算器”
- 仅保留 `Mk.I`、`Mk.II` 等游戏官方写法，不作为未翻译文案处理

界面翻译位于 `public/i18n/zh.json`。

### 5. 部署与工程配置

- 新增 GitHub Pages 自动部署工作流 `.github/workflows/deploy.yml`
- 工作流会自动以仓库名作为子路径构建，无需手动配置 `baseHref`
- 构建时生成 `404.html`，支持直接访问 `/dsp` 等前端路由
- 移除了上游专用的 `build.yml`、`staging.yml`、`tests.yml`，避免因缺少上游仓库密钥或旧测试数据而失败
- 使用 Prettier 整理了本次修改涉及的文件

## 功能

- 目标产物 / 配方产量反推：计算所需原料、设备、传送带与电力
- 列表、流程图、数据三种视图
- 黑雾建筑、弹药、无人机与科技
- 全息信标、黑雾引力透镜等后续版本内容
- 预设方案、增产剂、燃料、设备等级、矿脉利用等完整设置
- 深色太空主题界面，适配桌面端与移动端

## 本地运行

环境要求：Node.js 22 或更高版本。

```bash
npm ci
npm start
```

然后打开 <http://localhost:4200>，或者直接访问 <http://localhost:4200/dsp>。

生产构建：

```bash
npm run build
```

构建产物位于 `dist/factoriolab/browser/`。

## 部署到 GitHub Pages

仓库已包含 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，推送到 `main` 后会自动构建并发布到 GitHub Pages。

首次使用需要在 GitHub 上开启 Pages：

1. 打开仓库的 **Settings → Pages**
2. **Build and deployment → Source** 选择 **GitHub Actions**
3. 推送到 `main`，或在 **Actions** 页面手动运行 **Deploy to GitHub Pages**

部署成功后访问地址为：

```
https://<你的GitHub用户名>.github.io/<仓库名>/
```

例如本仓库对应：

```
https://night-ci.github.io/Dyson-Sphere-Program-factoriolab-zn/
```

工作流会自动使用仓库名作为子路径（`--base-href`），因此即使仓库改名也能正常工作；页面路由已通过 `404.html` 回退支持直接访问 `/dsp` 等子路径。

## 数据与汉化来源

- 物品 / 科技的基础中文名称来自游戏内置简体中文本地化文本与 [戴森球计划 BWIKI](https://wiki.biligame.com/dsp/)
- 黑雾与后续版本内容参考 [DSP Wiki](https://dsp-wiki.com/) 及官方更新日志
- 物品 / 配方数据来自 FactorioLab 的 `public/data/dsp`

若发现译名与游戏内不一致，欢迎提交 Issue 或 PR 修正 `public/data/dsp/i18n/zh.json` 与 `public/i18n/zh.json`。

## 已知事项

- 上游单元测试中有大量 Factorio 专用用例，当前尚未按“只保留 DSP”的数据结构调整；仓库已移除自动测试工作流，当前以 `npm run lint`、`npm run build` 和浏览器实测作为主要验证方式
- `src/tests/mocks/fixtures/` 中仍保留少量测试夹具，仅用于旧测试数据引用，不会进入生产构建
- 本项目为社区爱好者项目，与游戏开发商及 FactorioLab 原作者无隶属关系

## 致谢

- 原项目：[factoriolab/factoriolab](https://github.com/factoriolab/factoriolab)（MIT License）
- 游戏：戴森球计划（Youthcat Studio / Gamera Game）

## License

[MIT](./LICENSE)
