# 微信异形红包 Skill

说一句想法，或给一张照片，让 Codex 设计微信红包封面、封面挂件和聊天气泡挂件。v1.3.1 默认自由创作，无需先选模板。

[下载 Skill 安装包](https://raw.githubusercontent.com/Return7-T/wechat-hongbao/main/dist/wechat-hongbao.zip) · [19 套可复现示例](examples/README.md) · [制作流程](skills/wechat-hongbao/references/automatic.md) · [申请流程](skills/wechat-hongbao/references/platform.md)

> 用 $wechat-hongbao 做个异形红包。我家猫打翻了牛奶杯，聊天里只露出猫爪和杯子，点开才发现洒出来的是一整条银河。

![打翻了银河。左侧是拆红包效果，右侧是聊天气泡](media/galaxy.jpg)

上面这套只给了文字。猫和牛奶杯在同一张画面里等比缩放，先试排昵称、祝福语和开钮，再参照主图另画气泡里的爪子和杯子。查看[这套的素材与排版文件](examples/galaxy/)。

## 安装到 Codex

下载上面的安装包，解压后把 `wechat-hongbao` 文件夹放进 `~/.codex/skills/`。安装 Node.js 20 或更高版本，然后在终端执行以下命令。

```sh
cd ~/.codex/skills/wechat-hongbao
npm ci --no-fund --no-audit
node scripts/test.mjs
node scripts/test-auto.mjs
```

新开会话，直接写想法即可。也可以拖入一张照片，试试下面这句。

> 用 $wechat-hongbao 把我家猫做成一台扭蛋机。保留它左耳的颜色，让一只爪子举起来。玻璃上半留给祝福语，聊天气泡里要露出猫耳和机脚。给我原图、聊天和拆开预览，以及分开上传的三个文件。

可以使用 Codex 中可用的图片工具，也可以用 Nano Banana 3 或 GPT Image 2.6 生成后，把原始 PNG 交给 Skill。模型访问权限和费用由你使用的服务决定。本地排版脚本不调用模型，也不需要填写密钥。

## 想挑款或保留照片原样

- 需要灵感时再看[48 种构图](skills/wechat-hongbao/references/design.md)、[36 种画法](skills/wechat-hongbao/references/styles.md)或[图文选款册](skills/wechat-hongbao/references/lookbook.md)。明确点名款式才引用相应构图。
- 保留原图可直接用浏览器打开安装包里的 [assets/photo.html](skills/wechat-hongbao/assets/photo.html)。拖入照片即可本机试装四款，调整取景后下载。这个页面不联网，也不调用图片模型。

![保留照片原貌的四款离线试装](media/auto-four.jpg)

## 画面怎样伸出红包

![扭蛋机、拍立得和爆米花桶](media/objects.jpg)

- **整只红包变成物件。** 用一张正面透明原稿同时裁出主图与边缘。适合机器、相机和纸桶，能让两侧线条在接缝处对齐。
- **让原图里的东西探出边缘。** 保留主图，另画一层透明的耳朵、鱼尾或花枝。用同一张参考图约束花纹、纸张质感与光线。

![羊毛小羊、锦鲤和纸雕喜鹊的拆红包与聊天气泡效果](media/edges.jpg)

## 在本地复现一套

克隆仓库，在仓库根目录运行以下命令。示例已附原画，无需调用图片模型。

```sh
npm ci --prefix skills/wechat-hongbao --no-fund --no-audit
node skills/wechat-hongbao/scripts/pack.mjs build examples/galaxy/plan.json my-galaxy
node skills/wechat-hongbao/scripts/pack.mjs verify my-galaxy/upload
```

双击 `my-galaxy/preview.html` 查看聊天和拆开预览。切换长提示，检查祝福语会不会盖住眼睛。输出位置请使用新的目录。

打开 `upload` 文件夹，按中文文件名上传到微信后台的同名栏位。旧版英文文件名仍可通过 `verify` 校验。

| 微信后台栏位 | 上传文件 | 尺寸 | 静态上限 |
| --- | --- | --- | --- |
| 封面图 | `封面图.jpg` | 957 × 1278 | 500 KB |
| 封面挂件 | `封面挂件.png` | 1053 × 1746 | 300 KB |
| 气泡挂件 | `气泡挂件.png` | 480 × 384 | 300 KB |

只有封面图必填。脚本会回读挂件，检查气泡中间 216 行是否完全透明。整件物品的气泡取景使用 `optional/bubble-background.jpg` 试排，需平台支持更换气泡背景。若只能裁切主图，请在后台调整取景或换成独立的顶部装饰。

扭蛋机还附了 [两秒动态试装](media/motion.mp4) 和 [48 帧挂件 ZIP](examples/machine/result/optional/pendant-24fps.zip)。想自己制作，可参考 [导出与动画说明](skills/wechat-hongbao/references/export.md)。

## 使用范围

预览参考微信 2026 年 11 月版模板。示例仅供设计与本地测试，未提交平台审核。请使用自己的原创或授权素材，提交前以[微信红包封面开放平台](https://cover.weixin.qq.com/#/doc?page=design)的当前规则与手机预览为准。Skill 不会登录微信、提交审核、购买或发放封面。

Skill 代码和技术文档按 [MIT 许可](LICENSE) 发布。依赖按各自许可证使用。
