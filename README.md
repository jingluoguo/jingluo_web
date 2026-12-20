# jingluo_web

Jingluo Guo 的个人主页。

- **React 版（当前线上）**：`react/` 目录，Vite + React 18，部署在 GitHub Pages。
- **Flutter 版（历史）**：仓库根目录的 `lib/`、`web/`、`android/`、`ios/`，保留作为原始实现。

站点数据统一来自仓库根目录的 [`author.json`](./author.json)，构建时由 `react/scripts/sync-data.mjs` 自动同步到 React 项目内，做到单一数据源。

---

## 本地开发（React）

需要 Node.js 20+。

```bash
cd react
npm install        # 首次安装依赖
npm run dev        # 本地开发，默认 http://localhost:5173
npm run build      # 构建到 react/dist
npm run preview    # 预览构建产物
```

> `npm run dev` 和 `npm run build` 会自动把根目录 `author.json` 同步到 `react/src/author.json`。修改作者/作品信息后，改的是根目录 `author.json` 即可。

---

## 发布与版本（基于 Git Tag）

线上页面**只在推送 `v*` 标签时更新**，普通的 `git commit` / `git push` 不会影响线上现状。

`.github/workflows/deploy.yml` 的触发规则：

```yaml
on:
  push:
    tags: ['v*']
```

### 发布一个新版本

```bash
# 1. 提交改动到 master
git add . && git commit -m "feat: 更新主页内容"
git push origin master

# 2. 打标签并推送，触发部署
git tag v1.0.0
git push origin v1.0.0
```

推送标签后，GitHub Actions 会：

1. 安装依赖并构建 React；
2. 把 tag 名（如 `v1.0.0`）注入页面，显示在页脚版本号；
3. 将产物部署到 `gh-pages` 分支；
4. 额外保存一份快照到 `versions/<tag>/`，可长期通过
   `https://jingluoguo.github.io/jingluo_web/versions/v1.0.0/` 访问该历史版本。

也可以在该仓库 Actions 页面手动触发 `workflow_dispatch`，并指定版本号。

### 首次配置 GitHub Pages（一次性）

1. 进入仓库 **Settings → Pages**；
2. **Build and deployment → Source** 选择 **Deploy from a branch**；
3. 分支选 **`gh-pages`**，目录选 **`/ (root)`**，保存；
4. 确认仓库 **Settings → Actions → General → Workflow permissions** 为 **Read and write permissions**（`peaceiris/actions-gh-pages` 需要写权限推送 gh-pages 分支）。

> 若使用自定义域名，在仓库 Settings → Pages 配置 Custom domain，并新增仓库变量 `PAGES_CNAME` 为你的域名（如 `www.example.com`），打包时会自动写入 `CNAME` 文件。

### 版本与回滚

- 每个 tag 对应一个不可变快照，线上 `versions/<tag>/` 目录长期保留；
- 回滚到旧版本：重新打一个 tag（如 `v1.0.1`）指向想发布的 commit 并推送即可；
- 想删除某个历史快照，直接在 `gh-pages` 分支删除对应 `versions/<tag>/` 目录。

---

## 目录结构

```
.
├── author.json                # 站点单一数据源（作者、标签、作品）
├── react/
│   ├── src/
│   │   ├── App.jsx            # 5 个 Tab 页面 + 导航
│   │   ├── data.js            # 数据整理（author.json + 文章）
│   │   ├── styles.css         # 深色主题与响应式样式
│   │   └── main.jsx
│   ├── public/                # 头像、社交图标、作品封面
│   ├── scripts/sync-data.mjs  # 同步 author.json
│   ├── vite.config.js         # 相对 base，适配项目页多路径
│   └── package.json
└── .github/workflows/deploy.yml  # 按 tag 部署
```
