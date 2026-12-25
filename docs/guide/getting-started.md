# 快速上手

## 获取模板

克隆仓库到本地，或者直接下载 ZIP：

```bash
git clone https://github.com/Zerin-emm/Best-README-Template.git
```

## 接入你的项目

1. 复制模板文件到你自己的仓库根目录：
   - 想要纯空白起步：复制 `BLANK_README.md` 并重命名为 `README.md`。
   - 想要带中文排版和语言切换的版本：复制 `README.md`（以及需要英文版时的 `README.en.md`）。
2. 替换模板中的占位内容：
   - 将仓库链接、`OWNER/REPO`、邮箱、用户名替换为你自己的信息。
   - 将 `images/logo.png` 和 `images/screenshot.png` 换成你的项目图标和界面截图，或修改引用路径。
   - 在“技术栈”部分删除用不到的框架徽章，保留实际用到的几项。
3. （可选）同步 Issue 模板：复制 `.github/ISSUE_TEMPLATE/` 目录到你的仓库，即可获得中英双语的 Bug 与功能请求模板。

## 本地运行本站

如果你修改了 `docs/` 下的站点内容，可以在本地预览：

```bash
cd docs
npm install
npm run docs:dev
```

构建静态产物：

```bash
npm run docs:build
```
