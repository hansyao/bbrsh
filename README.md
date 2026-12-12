# BARBARA — 上海芭芭拉有限公司 官网

基于 `bbrsh.pptx` 公司介绍制作的中英双语静态官网，外加中英文企业宣传片；Vue 3 + Vite 构建，纯静态输出。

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
| 交互 | IntersectionObserver 滚动渐入 / 导航高亮；中英切换；视频随语言换源并续播 |
| 图标 | 全部来自 PPT 内嵌透明 PNG，无第三方图标库 |
| 字体 | 系统字体栈（Arial + 苹方/微软雅黑），无外部字体请求 |
| 媒体 | 两条 60 秒 MP4（中/英），`preload="none"`，不影响首屏 |
| 运行时依赖 | 仅 `vue`；构建后 ≈121 KB JS（gzip 45 KB）+ 42 KB CSS（gzip 8 KB） |

## 开发与构建

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 输出到 dist/
npm run preview  # 本地预览构建产物
npm run verify   # 校验 images/ 与 videos/ 引用存在 + 中英文案无缺项
```

`dist/` 可直接丢到 Nginx / 对象存储；因使用相对路径，放在 `https://example.com/bbrsh/` 这类子目录下也无需改配置。

## 宣传片

首页在「关于我们」之后有一个深色的「宣传片」区块（导航项 **Film / 宣传片**，锚点 `#film`），播放器宽度占满容器，比例为 16:9。

| 文件（`public/videos/`） | 内容 | 规格 |
|---|---|---|
| `barbara-company-film-en-60s-voiced.mp4` | 英文旁白 + 原创配乐（站内播放） | 60.00s / 1080p / 4.2 MB |
| `barbara-company-film-zh-60s-voiced.mp4` | 中文旁白 + 原创配乐（站内播放） | 60.00s / 1080p / 4.1 MB |
| `barbara-company-film-en-60s.mp4` / `-zh-60s.mp4` | 静音版，适合展会循环 | 60.00s / 2.6–2.7 MB |
| `barbara-company-film-en-voiced.mp4` | 30 秒英文有声版 | 30.00s / 1.7 MB |
| `barbara-company-film-en.mp4` | 30 秒英文静音版 | 30.00s / 0.9 MB |
| `*.srt` / `*.jpg` | 独立字幕与封面 | — |

两版 60 秒片都包含电梯（门机、驱动、家用电梯部件）与自动扶梯（梯级、梳齿板、梯级自动化产线）各 9 秒的独立镜头；字幕烧录在画面内，另附 SRT 便于二次剪辑。

### 站内播放器

- **语言映射**：`src/data/content.js` 的 `film.versions` 按 `lang` 提供片源、封面与字幕；英文站加载 `-en-60s-voiced.mp4`，中文站加载 `-zh-60s-voiced.mp4`，角标同步显示 “English narration · 60 seconds” 或 “中文旁白 · 60 秒”。
- **切换续播**：切换语言时先记录 `currentTime` 与播放状态，新片源触发 `loadedmetadata` 后跳回原进度并继续播放（已在线上验证可接上）。
- **性能与可访问性**：`preload="none"` + 封面图，首屏不下载 4 MB 视频；`playsinline` 适配 iOS；播放器下方提供 MP4 与 SRT 下载。

### 重新渲染

| 内容 | 位置 |
|---|---|
| 60 秒分镜与英文文案 | `scripts/film_minute.py` |
| 中文标题、图注与字幕 | `scripts/film_zh.py` |
| 30 秒分镜 | `scripts/render-company-film.py` 的 `SHOTS` |
| 语音、配乐与混音 | `scripts/voice-company-film.py` |

```bash
# 画面（以 60 秒中文为例；英文用 --lang en）
python3 scripts/render-company-film.py --seconds 60 --lang zh
# 旁白 + 配乐 + 封装
python3 scripts/voice-company-film.py --seconds 60 --lang zh \
  --model kokoro-v1.0.int8.onnx --voices voices-v1.0.bin
```

- 依赖：Python 3、FFmpeg（libx264、librsvg）、ffprobe；中文画面使用文泉驿正黑，英文使用 Liberation Sans / DejaVu Sans Mono。
- 中文语音还需 `misaki[zh]==0.9.4`，并使用包含 `zf_xiaoxiao` 的完整 v1.0 音色库（不是仅含英文音色的精简库）。
- 模型从 [kokoro-onnx 发布页](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) 获取，不需要提交；CI 只复制成片，不渲染。
- 梯级与梳齿板细节裁自仓库内 `bbrsh.pptx` 第 8 页，裁剪范围避开品牌标志区。

## 部署（GitHub Actions → GitHub Pages）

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
├── index.html                    # 站点入口（title / description / OG）
├── public/images/                # 从 PPT 提取并重命名的素材
│   └── icons/                    # PPT 原生橙色透明图标（15 个，站内使用 12 个）
├── public/videos/                # 中英文宣传片（MP4 / SRT / 封面，约 16 MB）
├── .github/workflows/deploy.yml  # 推送即构建并发布到 Pages
├── scripts/
│   ├── verify.mjs                # 内容与素材自检
│   ├── render-company-film.py    # 画面渲染（30 / 60 秒，中 / 英）
│   ├── voice-company-film.py     # 旁白 + 配乐 + 封装
│   ├── film_minute.py            # 60 秒分镜与英文文案
│   └── film_zh.py                # 中文标题、图注与字幕
└── src/
    ├── App.vue                   # 页面骨架（11 个区块 + 返回顶部）
    ├── main.js
    ├── assets/styles/            # tokens.css（品牌色板）/ base.css（基础与组件原语）
    ├── data/content.js           # ★ 全站文案与数据（中英双语唯一数据源，含 film）
    ├── data/assets.js            # 资源路径解析（适配 base）
    ├── i18n/index.js             # locale 状态 + t() + localStorage 记忆
    ├── composables/useReveal.js
    └── components/               # 16 个组件（页头 / 11 个区块 / 页脚 / 通用件）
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
- 换片源或字幕：改 `film.versions` 里的 `src / poster / subtitles`；新增语言需同时提供 `lang` 与 `narration`。
- 增删导航项：改 `nav` 数组。页头在 1600px 以下隐藏品牌副标题；超过 7 项时要重新核对 1280px 附近的宽度。

## 响应式适配

断点按“内容先撑不下再换布局”的原则设定，已在 320 / 360 / 390 / 414 / 768 / 1024 / 1161 / 1280 / 1440 / 1600 实测（`scrollWidth == clientWidth`，无横向滚动、无元素越界）。

| 断点 | 变化 |
|---|---|
| ≥1600px | 容器 1240px、纵向留白 112px、显示品牌副标题 |
| ≤1599px | 隐藏品牌副标题，为 7 个导航项留出空间 |
| ≥1280px | 完整导航 + 右侧 Contact 按钮 + 语言切换 |
| 1161–1279px | 隐藏 Contact 按钮，导航字号/间距收紧 |
| ≤1160px | 汉堡菜单 + 下拉抽屉（`100dvh` 上限、可滚动、锁定背景） |
| ≤1080px | 产品卡 3→2 列、光伏重点块单列、能力卡每行 2 张、愿景块 5→3 列 |
| ≤1020px | 营收图表与文案上下堆叠 |
| ≤980px | Hero 双栏→单栏，关于/原则/质量/全球/联系转单栏，质量流程图竖排 |
| ≤940px | 联系区「联系方式 + 卡片」上下堆叠 |
| ≤900px | 纵向间距 96→68px，左右留白 24→20px |
| ≤720px | 制造能力卡每行 1 张 |
| ≤700px | 产品卡 1 列 |
| ≤620px | 聚焦领域 2 列、架构图数字 2 列 |
| ≤560px | 宣传片角标换行降字号、图表数值标签与隔年刻度隐藏、页头控件缩小 |
| ≤420px | 页头最紧凑（logo 30px、语言切换 28px 高），聚焦卡内边距与字号下调 |

触屏额外处理：`@media (hover: none)` 关闭卡片悬停位移（避免点击后“粘住”），可点击区域最小 36–44px，抽屉支持惯性滚动与 `overscroll-behavior: contain`。

## 设计规范

色板直接取样自 PPT：主橙 `#F26B1D`、深墨 `#22282D`、正文灰蓝 `#4A5560`、分割线 `#D3D8DD`、浅底 `#F5F6F8`、浅橙 `#FDE9DC`。版式沿用 PPT 的“细线分隔 + 橙色小标签 + 大标题”风格；宣传片区块用深墨底，与相邻的浅色区块形成节奏。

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

原始 PPT 中的产品图分辨率多为 512×288，页面按卡片尺寸展示，未做全屏放大；宣传片也只使用这些图，属于图表式剪辑，不含实拍镜头。如需高清成片，建议补拍产品与产线素材后替换。

## 已知说明

- PPT 未提供矢量 logo，页头标志用“橙色图形（slide 2 图元）+ BARBARA 文字”组合，替换时只需覆盖 `public/images/brand-mark.png`。
- 销售额、产能为 PPT 标注的近似值，页面已注明 “Values are approximate”。
- 质量指标 FTB / FPY / QC / PPM 按 PPT 原样保留缩写，未扩写。
- 宣传片旁白是 Kokoro 本地合成的 AI 语音，不是真人录音，也未克隆任何真人音色；字幕烧录在画面内，页面上另有 SRT 下载。
- 片中的公司信息、产品名称与联系方式建议在对外投放前由销售再确认一次；片尾邮箱保留约 8 秒。
