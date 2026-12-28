# 从原画到上传文件

使用 Node.js 20 或更新版本。在 Skill 根目录第一次运行 `npm ci --no-audit --no-fund`。以后无需联网导出。资源路径以配置所在目录为准，命令里的路径以当前目录为准。尽量用 sRGB 原稿。运行前不要覆盖已有内容，换新输出目录。

## A. 整体物件

同目录放入 master.png 和 plan.json。母图必须是透明背景完整正视物件，比例接近 1053 比 1746。用以下配置起步。

```json
{
  "master": "master.png",
  "box": [20, 8, 1013, 1728],
  "matte": "#d62920",
  "textShade": 0
}
```

box 为去透明余边后填入的大画布框 [左, 上, 宽, 高]，物件模式会按框缩放两个方向。尽量让框与原物比例一致，超过约两成偏差会报错。matte 用靠近外缘的主色，填补透明空隙。textShade 取 0 至 0.75，在主图叠加柔和暗部帮助文字识别。主要特征仍被挡时应重排。宽肩直身比细颈瓶更容易遮住底下的矩形。

脚本以官方示例 PSD 中的封面挂件画布为原点，从 (48,114) 取 957×1278 的主图。挂件留出叠合边，腰封两边渐隐。下方弧形是系统绘制，配色要和腰封接近。挂件下部不建议编辑的位置按模板遮挡层外接矩形 x 144 至 908、y 1326 至 1625 做保守避让。此框和程序中的渐隐宽度是本工具的取舍。

聊天视图采用同一物件的缩小版。模板里气泡图起点 (15,60)，挂件起点 (243,0)，横向差 228 px。用同一份缩略图裁出中段和上下段。optional/bubble-background.jpg 是 720×264 的匹配背景，尺寸取自 PSD。仅在支持更换气泡图且符合原图来源要求时使用，不能传到挂件槽。若平台只允许主图裁切，优先使用平台取景，检查接缝。对不上时改用独立耳朵、胶带等上下不需要拼接的装饰，或省略气泡挂件。

## B. 主图与独立挂件

```json
{
  "cover": "art.png",
  "position": "centre",
  "pendant": [{"image":"top.png","box":[300,7,454,224]}],
  "bubble": [{"image":"top.png","box":[198,3,239,92]}],
  "bubbleY": 20
}
```

主图不透明，等比裁满，position 可用 centre、north、south。两种挂件都可省略或传入多个层。每层默认修剪透明余边后等比居中放进所在画布的 box，已对齐整张模板的图使用 "trim":false 和全画布框。bubbleY 取 0 至 100，表示聊天预览从上到下的裁切偏好，不会自动改后台设置。不要把这个字段误用作挂件坐标。

## 检查

```sh
node scripts/pack.mjs build /path/to/plan.json /path/to/out-v1
node scripts/pack.mjs verify /path/to/out-v1/upload
```

| 文件 | 像素 | 静态限制 | 用途 |
| --- | --- | --- | --- |
| cover.jpg | 957×1278 | 500 KB | 封面图必填，平台也支持 PNG、JPEG |
| pendant.png | 1053×1746 | 300 KB | 透明，拆开可见，选填 |
| bubble.png | 480×384 | 300 KB | 透明，聊天可见，选填 |

程序按 1 KB 等于 1000 字节留余量。逐像素回读气泡中间 216 行，即 y 从 96 到 311，任何非零 Alpha 都会报错。上部用 0 至 95，下部用 312 至 383。封面挂件中部不套用此规则。

report.json 的 bounds 右、下不含端点。nearUiPixels 和 waistBoxPixels 是几何预警，不能判定主图是否压字。verify 仅核对本程序约定文件名和格式的静态文件，其中两张挂件可选。仍需看 preview.html 的长提示和小图，检查露底、假透明、色带、白边、祝福语对比度和去掉按钮后的完整性。平台手机预览优先。

## 动态选项

- 气泡挂件只做静态。封面图可以另用 MP4，建议 3 比 4，低于 4K，1 至 3 秒，H.264/AVC、YUV 4:2:0，至多 30 fps、3000 kbit/s、20 MB。封面挂件不走 MP4。
- 已有 PNG 动画时，按 24 fps 导出 24 至 72 张，在独立目录从 00001.png 开始连续命名。封面按 957×1278，ZIP 至多 50 MB。挂件按 1053×1746，ZIP 至多 20 MB。以下命令检查尺寸、编码、连续性、体积，回读 ZIP。需自行核对原时间轴帧率。工具使用不二次压缩的 ZIP，建议先优化单帧。动态挂件每帧都要留可见像素。

```sh
node scripts/pack.mjs frames /path/to/frames /path/to/pendant.zip pendant
node scripts/pack.mjs frames /path/to/cover-frames /path/to/cover.zip cover
```

金属或玻璃上可选局部反光。lights.json 例子为 `{"frames":48,"lights":[[143,190,76,0.16],[529,80,63,0.33]]}`，每组为 [中心 x, 中心 y, 半径, 在总时长中最亮的时刻比例]。从实物上取坐标，避开文字、金币与腰封，不要照搬到其他原图。该脚本只会生成小范围光点，不会自动让角色眨眼或移动。

```sh
node scripts/sparkle.mjs /path/to/upload/pendant.png /path/to/lights.json /path/to/motion
```

动态和静态挂件在同一位置二选一。不要把整个项目或某一张预览图当作动画上传。
