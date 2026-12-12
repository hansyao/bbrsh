# BARBARA — 上海芭芭拉有限公司 官网

基于 `bbrsh.pptx` 公司介绍制作的中英双语静态官网，Vue 3 + Vite 构建，纯静态输出。

| | |
|---|---|
| 线上地址 | https://blog.oneplus-solution.com/bbrsh/ （GitHub Pages，域名继承自 `hansyao.github.io` 的自定义域名） |
| 代码仓库 | https://github.com/hansyao/bbrsh |

## 技术栈

| 项目 | 说明 |
|---|---|
| 框架 | Vue 3（Composition API，`<script setup>`） |
| 构建 | Vite 6，`base: './'`，可部署到任意子目录 |
| 样式 | 原生 CSS（设计变量 + 组件 scoped CSS），无 UI 框架 |
| 交互 | IntersectionObserver 滚动渐入 / 导航高亮，自写 `v-reveal` 指令 |
| 图标 | 全部来自 PPT 内嵌透明 PNG，无第三方图标库 |
| 字体 | 系统字体栈（Arial + 苹方/微软雅黑），无外部字体请求 |
| 运行时依赖 | 仅 `vue`，构建后 ≈118 KB JS（gzip 44 KB）+ 38 KB CSS（gzip 7 KB） |

## 开发与构建

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
npm run preview  # 本地预览构建产物
npm run verify   # 校验所有图片引用存在 + 中英文案无缺项
```

`dist/` 可直接丢到 Nginx / 对象存储；因使用相对路径，放在 `https://example.com/bbrsh/` 这类子目录下也无需改配置。

## 部署（GitHub Actions → GitHub Pages）

### 宣传片素材

**中文版（60 秒）**：`public/videos/barbara-company-film-zh-60s-voiced.mp4` 含普通话 AI 旁白、原创配乐及内嵌简体中文字幕；同目录的 `barbara-company-film-zh-60s.srt`、`.jpg` 和 `.mp4` 分别是独立字幕、封面和静音版。中文标题与图注按英文版分镜重新排版，使用文泉驿正黑，不在英文字幕上叠字。中文文案集中在 `scripts/film_zh.py`。

重做中文版时，两个渲染脚本均传入 `--seconds 60 --lang zh`。语音渲染需要在原有的 Kokoro 环境中额外安装 `misaki[zh]==0.9.4`；`--voices` 使用包含 `zf_xiaoxiao` 的 v1.0 音色库，而不是仅包含英文音色的精简库。中文和英文成片各自输出，不会互相覆盖。

一分钟有声版：`public/videos/barbara-company-film-en-60s-voiced.mp4`。6–15 秒介绍电梯门机、驱动与家用电梯部件，15–24 秒介绍扶梯梯级、梳齿板和梯级自动化产线。另附同名系列的静音 MP4、英文 SRT 和 JPG 封面。以下两个渲染脚本分别加上 `--seconds 60` 即可重做长版；不加该参数仍然制作 30 秒版。长版分镜在 `scripts/film_minute.py`，梯级和梳齿板细节裁自仓库原始 `bbrsh.pptx` 第 8 页，不包含品牌标志区。

`public/videos/barbara-company-film-en.mp4` 是 30 秒、1920×1080、25 fps 的 H.264 静音英文版。英文字幕已烧录，播放时不需要加载字幕轨。同目录附有可供剪辑的 `.srt` 字幕和 `.jpg` 封面。视频没有嵌入首页，不会增加首页加载流量。

需要改片时，修改 `scripts/render-company-film.py` 中的分镜与英文文案，并运行 `python3 scripts/render-company-film.py`。本地渲染使用 Python 3 标准库、FFmpeg（libx264、librsvg）、ffprobe 以及 Liberation Sans、DejaVu Sans Mono 字体；只使用现有 PPT 提取图，不依赖云服务。网站的常规构建直接复制成片，无须在 CI 中渲染。

另有 `public/videos/barbara-company-film-en-voiced.mp4`：同一画面，配 Kokoro `af_heart` 合成的美式英文旁白与原创器乐配乐。没有使用真人录音或声音克隆。音频随 MP4 一起分发；静音版仍可用于展会。

重新制作有声版时，在独立的 Python 环境中安装 `kokoro-onnx==0.6.1`，从 [kokoro-onnx 模型发布页](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) 下载 `kokoro-v1.0.int8.onnx` 和 `voices-v1.0.bin`，在两者所在的目录运行：

```bash
python3 /home/hansyao/bbrsh/scripts/voice-company-film.py --model kokoro-v1.0.int8.onnx --voices voices-v1.0.bin
```

脚本读取现有 SRT 的台词和起止时间，在本机生成语音、合成配乐，再将音频与原视频轨封装。可加 `--preview opening.wav` 只试听第一句。模型不需要提交或上传到 GitHub Pages。

### 站内播放器

首页在「关于我们」之后新增了「宣传片」区块（导航项 Film / 宣传片，锚点 `#film`）。播放器按当前语言选择片源：英文站加载 `-en-60s-voiced.mp4`，中文站加载 `-zh-60s-voiced.mp4`，右上角标签同步显示 “English narration · 60 seconds” 或 “中文旁白 · 60 秒”。切换语言时组件先记录 `currentTime` 与播放状态，等新片源触发 `loadedmetadata` 后跳回原进度并继续播放，因此不会从头开始。

性能与可访问性：`preload="none"` + 封面图，首屏不下载 4 MB 视频；`playsinline` 适配 iOS；字幕已烧录进画面，另外提供 MP4 与 SRT 下载链接。片源与文案分别在 `public/videos/` 和 `src/data/content.js` 的 `film` 字段中，`npm run verify` 会同时校验 `images/` 与 `videos/` 的引用。

页头在 1600px 以下隐藏品牌副标题，为 7 个导航项留出空间；实测 320 / 360 / 768 / 1024 / 1161 / 1280 / 1440 / 1600 无横向溢出，导航文字未被压缩。

### 网站发布

推送到 `main` 即自动构建并发布，工作流见 `.github/workflows/deploy.yml`：

1. `npm ci` → `npm run build` → `npm run verify`
2. `actions/configure-pages` + `actions/upload-pages-artifact` 上传 `dist/`
3. `actions/deploy-pages` 发布（Pages 构建模式为 `workflow`）

- 线上地址：https://blog.oneplus-solution.com/bbrsh/
- 站点运行在子路径 `/bbrsh/` 下，依赖 `vite.config.js` 的 `base: './'`，不要改成 `'/'`。
- 手动触发：Actions 页面选 “Deploy to GitHub Pages” → Run workflow，或 `gh workflow run "Deploy to GitHub Pages"`。
- 推送工作流文件需要 token 具备 `Contents: write` + `Workflows: write`；修改 Pages 站点设置另需 `Pages: write`。

## 目录结构

```
├── index.html                 # 站点入口（title / description / OG）
├── public/images/             # 从 PPT 提取并重命名的素材
│   └── icons/                 # PPT 原生橙色透明图标（15 个，站内使用 12 个）
├── scripts/verify.mjs         # 内容与素材自检
└── src/
    ├── App.vue                # 页面骨架（10 个区块 + 返回顶部）
    ├── main.js
    ├── assets/styles/         # tokens.css（品牌色板）/ base.css（基础与组件原语）
    ├── data/content.js        # ★ 全站文案与数据（中英双语唯一数据源）
    ├── data/assets.js         # 资源路径解析（适配 base）
    ├── i18n/index.js          # locale 状态 + t() + localStorage 记忆
    ├── composables/useReveal.js
    └── components/            # 15 个组件（页头 / 10 个区块 / 页脚 / 通用件）
```

## 如何改内容

所有文案集中在 `src/data/content.js`，字段形如：

```js
title: { en: 'Building, Transportation & Construction', zh: '建筑 · 交通 · 建筑工业' }
```

- 改文案：直接改 `en` / `zh`，两侧必须同时存在（`npm run verify` 会检查）。
- 加产品：在 `products.items` 追加对象，字段 `id / title / desc / image|icon / bullets|process`。
- 加设备能力：在 `capabilities.items` 追加，字段 `title / image / alt / points`。
- 营收数据：`growth.revenue`（来自 PPT 内嵌图表，2010–2024 共 15 个点）。

## 响应式适配

所有断点按"内容先撑不下再换布局"的原则设定，已在 320 / 360 / 390 / 414 / 768 / 1024 / 1180 / 1440 / 1920 九个宽度用无头浏览器实测（`scrollWidth == clientWidth`，无横向滚动、无元素越界）。

| 断点 | 变化 |
|---|---|
| ≥1600px | 容器 1240px，纵向留白加大到 112px |
| ≥1280px | 完整导航 + 右侧 Contact 按钮 + 语言切换 |
| 1161–1279px | 隐藏 Contact 按钮，导航字号/间距收紧 |
| ≤1160px | 汉堡菜单 + 下拉抽屉（`100dvh` 上限、可滚动、锁定背景） |
| ≤1080px | 产品卡 3→2 列、光伏重点块单列、能力卡改为每行 2 张、愿景块 5→3 列 |
| ≤1020px | 营收图表与文案上下堆叠 |
| ≤980px | Hero 双栏→单栏，关于/原则/质量/全球/联系全部转单栏，质量流程图竖排（箭头转 90°） |
| ≤940px | 联系区「联系方式 + 卡片」上下堆叠 |
| ≤900px | 纵向间距 96→68px，左右留白 24→20px |
| ≤720px | 制造能力卡每行 1 张 |
| ≤700px | 产品卡 1 列 |
| ≤620px | 聚焦领域 2 列、架构图数字 2 列 |
| ≤560px | 隐藏品牌副标题、图表数值标签与隔年刻度、页头控件缩小 |
| ≤420px | 页头最紧凑（logo 30px、语言切换 28px 高），聚焦卡内边距与字号下调 |

触屏额外处理：`@media (hover: none)` 关闭卡片悬停位移（避免点击后"粘住"），可点击区域最小 36–44px，抽屉支持惯性滚动与 `overscroll-behavior: contain`。

## 设计规范

色板直接取样自 PPT：主橙 `#F26B1D`、深墨 `#22282D`、正文灰蓝 `#4A5560`、分割线 `#D3D8DD`、浅底 `#F5F6F8`、浅橙 `#FDE9DC`。版式沿用 PPT 的“细线分隔 + 橙色小标签 + 大标题”风格。

## 素材说明

| 文件 | 来源 | 处理 |
|---|---|---|
| `hero-architecture.jpg` | slide 1 图片 | PNG → JPG（256 KB → 33 KB） |
| `product-escalator.jpg` | slide 8 图片左侧 | **裁剪以避开 Otis / Hitachi / Schindler / ThyssenKrupp 等第三方 logo** |
| `project-facade.jpg` | slide 26 建筑图 | 裁掉右侧白边并放大 |
| `factory-hall.jpg` | slide 20 车间横图 | 裁掉四周白边 |
| `world-map.jpg` | slide 25 | 直接使用（原图 1824×1024） |
| `principles-graphic.jpg` | slide 5 | PNG → JPG |
| `product-*.jpg` / `capability-*.jpg` | slide 8–22 | 原样重命名 |
| `icons/*.png` | slide 2–26 | 原样使用（透明底，橙色与品牌色一致） |

原始 PPT 中的产品图分辨率多为 512×288，页面按卡片尺寸展示，未做全屏放大；如需大图请向原厂索取高清素材。

## 已知说明

- PPT 未提供矢量 logo，页头标志用“橙色图形（slide 2 图元）+ BARBARA 文字”组合，替换时只需覆盖 `public/images/brand-mark.png`。
- 销售额、产能为 PPT 标注的近似值，页面已注明 “Values are approximate”。
- 质量指标 FTB / FPY / QC / PPM 按 PPT 原样保留缩写，未扩写。
