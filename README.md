# 戴森球计划量化计算器

基于 [FactorioLab](https://github.com/factoriolab/factoriolab) 改造的 **戴森球计划（Dyson Sphere Program）** 专用量化计算器，简体中文版。

本项目已移除其他游戏的计算入口与数据，只保留戴森球计划；界面、物品、配方、科技与升级名称均已汉化。

## 功能

- 目标产物 / 配方产量反推：计算所需原料、设备、传送带与电力
- 列表、流程图、数据三种视图
- 支持黑雾（Dark Fog）建筑、弹药、无人机与科技
- 支持全息信标、黑雾引力透镜等后续版本内容
- 预设方案、增产剂、燃料、设备等级与矿脉利用等完整设置
- 深色太空主题界面，适配桌面端与移动端

## 本地运行

环境要求：Node.js 22 或更高版本。

```bash
npm ci
npm start
```

然后打开 <http://localhost:4200>。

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
- 物品/配方数据来自 FactorioLab 的 `public/data/dsp`

若发现译名与游戏内不一致，欢迎提交 Issue 或 PR 修正 `public/data/dsp/i18n/zh.json` 与 `public/i18n/zh.json`。

## 致谢

- 原项目：[factoriolab/factoriolab](https://github.com/factoriolab/factoriolab)（MIT License）
- 游戏：戴森球计划（Youthcat Studio / Gamera Game）

本项目为社区爱好者项目，与游戏开发商及 FactorioLab 原作者无隶属关系。

## License

[MIT](./LICENSE)
