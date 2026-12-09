# Shanshan Jiang · 个人学术主页

为 GitHub Pages 准备的中英双语静态学术主页。使用原生 HTML、CSS 和 JavaScript，无需安装 GitHub Desktop、Node.js 或网页框架即可通过 GitHub 网页更新。

- GitHub 账号：[nunuecho](https://github.com/nunuecho)
- 计划使用的仓库：`nunuecho.github.io`
- 发布后的目标网址：`https://nunuecho.github.io/`

上面的目标网址不代表已经发布；以 GitHub 仓库 Settings → Pages 显示的成功状态为准。

## 修改内容

主要编辑 `content.js`。姓名、单位、研究简介、论文、项目和联系方式集中管理；不知道或暂不公开的字段保留为空。请只放你愿意公开的信息。四个研究方向的卡片文案在 `site.js` 的 `translations` 中，修改时同步修改 `zh` 和 `en` 两组文字。

- `index.html`：页面结构、搜索引擎使用的初始标题和描述。
- `styles.css`：字体、颜色和响应式布局。
- `site.js`：语言切换及内容渲染。
- `content.js`：个人资料及成果内容。
- `assets/`：站点图标等静态素材。
- `.nojekyll`：让 GitHub Pages 直接发布静态文件。

配置对象中的注释给出了具体字段及条目格式。修改 JavaScript 时保留引号、逗号和括号；双语内容分别填写 `zh` 和 `en`。姓名或研究简介大幅调整时，同时更新 `index.html` 中的页面标题和描述。

网站中没有编造论文、代码项目、邮箱或统计数字。公开的单位名称来自本人 GitHub 资料；如果需要更详细的学院或联合培养信息，请自行补充准确表述。

## 首次发布到 GitHub Pages

可以全部通过浏览器完成：

1. 登录 GitHub，确认当前账号是 `nunuecho`。
2. 新建公开仓库 `nunuecho.github.io`，默认分支使用 `main`。
3. 将本目录内的文件和 `assets` 文件夹上传到仓库根目录。`index.html` 应直接位于根目录，不要额外套一层 `academic-site` 文件夹，也不要只上传压缩包。
4. 进入 **Settings → Pages → Build and deployment**。
5. Source 选择 **Deploy from a branch**，分支选择 **main**，目录选择 **/(root)**，保存。
6. 等待发布完成，然后打开 Pages 页面提供的 **Visit site** 链接。检查中英切换、手机显示及所有公开链接。

官方说明：[创建 GitHub Pages 网站](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)。

## 日常更新

在 GitHub 仓库打开 `content.js`，点击编辑，修改内容，再点击 **Commit changes** 保存。配置好 Pages 后，新提交会触发网站重新发布，无需再次建站。修改后检查 Pages 或 Actions 的发布结果。

建议每季度检查论文链接、联系方式及网站显示；有新成果时再更新内容，不必固定频率写博客。将网站源文件保存在本地另作备份。

## 费用及可迁移性

采用 GitHub 当前提供的免费公开仓库与 GitHub Pages 托管方式，使用默认网址，不需要购买服务器或域名。将来可以自选付费域名，也可将这些静态文件迁移到其他托管服务。

主页不使用第三方字体、分析脚本、追踪代码或外部 JavaScript 库。语言偏好保存在浏览器本地；网站没有后台数据库或访客登录系统。
