# 苦雪斋

> **一间慢慢收拾的电子书房。**

这里是「苦雪斋」——我的电子书房。读书笔记、随笔、学习记录与生活札记都放在里面；内容不必一次整理完备，慢慢读，慢慢写，也慢慢收拾。

🔗 **书房地址**：[https://fe-sequoia.github.io/blogs](https://fe-sequoia.github.io/blogs)

---

## 书房内容

目前大致分为以下几类，后续会按阅读和写作习惯继续调整：

- **随笔**：想法、计划与生活观察
- **读书笔记**：读过的书与留下的摘录、思考
- **健康记录**：身体管理与健康实践
- **片语**：按年度收集的短句、感想与格言

---

## 技术架构

- **框架**：Hexo 7
- **主题**：Sea
- **内容格式**：Markdown
- **部署**：GitHub Actions 自动构建并发布至 `gh-pages`
- **静态托管**：GitHub Pages

本地运行使用项目锁定的依赖，无需全局安装 `hexo-cli`。

---

## 常用命令

### 1. 安装依赖

```bash
npm install
```

### 2. 新建文章

```bash
npx hexo new "文章标题"
```

指定存放目录：

```bash
npx hexo new -p "read/2026/文章标题"
```

文章会生成在 `source/` 下的对应目录中。

片语按年度维护，每年一个文件，例如：

```text
source/_posts/phrases/2026/片语 2026.md
```

片语文章使用 `片语` 分类。正文按内容块展示，每个内容块右下角显示来源和时间；没有来源时只显示时间。来源格式示例：`--阿德勒·《理解人性》`。

普通文章如有引用来源，可在 front matter 中补充：

```yaml
citation: 《书名》或文章来源
citation_url: https://example.com/source
```

`citation_url` 可选，省略时只显示来源文字。

### 3. 本地预览

```bash
npm run clean
npm run server
```

访问 [http://localhost:4000](http://localhost:4000) 查看效果。

### 4. 构建检查

```bash
npm run clean
npm run build
```

构建产物位于 `public/`。

### 5. 发布

将修改提交并推送到 `main` 分支后，GitHub Actions 会自动执行构建和部署：

```bash
git add .
git commit -m "docs: 更新内容"
git push origin main
```

---

## 目录说明

- `source/_posts/`：文章源码，按主题分目录存放
- `source/about/`：关于页
- `source/reading/`：书架与读书清单
- `source/_posts/phrases/`：按年度整理的片语
- `source/archives/`：归档页
- `source/categories/`：分类页
- `source/tags/`：标签页
- `source/images/`：站点图片资源
- `_config.yml`：Hexo 全局配置
- `_config.sea.yml`：Sea 主题配置
- `.github/workflows/deploy.yml`：GitHub Actions 构建与部署脚本
- `themes/sea/`：本地 Sea 主题
- `db.json`：Hexo 本地缓存，不作为内容源文件维护

---

## 注意事项

- 站点部署在 GitHub Pages 子路径下，`_config.yml` 中的 `root: /blogs/` 必须保留，否则静态资源可能 404。
- 主题是 **Sea**，主题配置位于 `_config.sea.yml`，不是 NexT。
- 当前 `post_asset_folder: false`；公共图片建议放入 `source/images/`，并使用 `/blogs/images/...` 路径引用。
- 修改依赖后，应同步更新 `package.json` 和锁文件。
- 内容与栏目会持续调整，不追求一次整理到位。
