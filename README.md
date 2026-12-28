# 微信异形红包 Skill

把一张宠物照变成一台招财猫扭蛋机，或者让小羊从相纸边上探出头。这个 Codex Skill 帮你保留原图的造型和材质，拆出封面图、封面挂件和气泡挂件，再检查实际导出的文件。

[下载 Skill 安装包](https://raw.githubusercontent.com/Return7-T/wechat-hongbao/main/dist/wechat-hongbao.zip) · [六套可复现示例](examples/README.md) · [16 种构图和提示词](skills/wechat-hongbao/references/design.md) · [微信申请流程](skills/wechat-hongbao/references/platform.md)

![扭蛋机、拍立得和爆米花桶的拆红包与聊天气泡效果](media/objects.jpg)

## 安装到 Codex

下载上面的安装包，解压后把 `wechat-hongbao` 文件夹放进 `~/.codex/skills/`。安装 Node.js 20 或更高版本，然后在终端执行以下命令。

```sh
cd ~/.codex/skills/wechat-hongbao
npm ci --no-fund --no-audit
node scripts/test.mjs
```

新开一个会话，拖入一张清楚的照片，试试这句话。

> 用 $wechat-hongbao 把我家猫做成一台扭蛋机。保留它左耳的颜色，让一只爪子举起来。玻璃上半留给祝福语，聊天气泡里要露出猫耳和机脚。给我原图、聊天和拆开预览，以及分开上传的三个文件。

可以使用 Codex 中可用的图片工具，也可以用 Nano Banana 3 或 GPT Image 2.6 生成后，把原始 PNG 交给 Skill。模型访问权限和费用由你使用的服务决定。本地排版脚本不调用模型，也不需要填写密钥。

## 两种做法

- **整只红包变成物件。** 用一张正面透明原稿同时裁出主图与边缘。适合机器、相机和纸桶，能让两侧线条在接缝处对齐。
- **让原图里的东西探出边缘。** 保留主图，另画一层透明的耳朵、鱼尾或花枝。用同一张参考图约束花纹、纸张质感与光线。

![羊毛小羊、锦鲤和纸雕喜鹊的拆红包与聊天气泡效果](media/edges.jpg)

## 在本地复现一套

克隆仓库，在仓库根目录运行以下命令。示例已附原画，无需调用图片模型。

```sh
npm ci --prefix skills/wechat-hongbao --no-fund --no-audit
node skills/wechat-hongbao/scripts/pack.mjs build examples/machine/plan.json my-machine
node skills/wechat-hongbao/scripts/pack.mjs verify my-machine/upload
```

双击 `my-machine/preview.html` 查看聊天和拆开预览。切换长提示，检查祝福语会不会盖住眼睛。输出位置请使用新的目录。

| 文件 | 用途 | 尺寸 | 静态上限 |
| --- | --- | --- | --- |
| `upload/cover.jpg` | 封面图 | 957 × 1278 | 500 KB |
| `upload/pendant.png` | 拆红包时的装饰 | 1053 × 1746 | 300 KB |
| `upload/bubble.png` | 聊天气泡的装饰 | 480 × 384 | 300 KB |

只有封面图必填。脚本会回读挂件，检查气泡中间 216 行是否完全透明。整件物品的气泡取景使用 `optional/bubble-background.jpg` 试排，需平台支持更换气泡背景。若只能裁切主图，请在后台调整取景或换成独立的顶部装饰。

扭蛋机还附了 [两秒动态试装](media/motion.mp4) 和 [48 帧挂件 ZIP](examples/machine/result/optional/pendant-24fps.zip)。想自己制作，可参考 [导出与动画说明](skills/wechat-hongbao/references/export.md)。

## 使用范围

预览参考微信 2026 年 11 月版模板。示例仅供设计与本地测试，未提交平台审核。请使用自己的原创或授权素材，提交前以[微信红包封面开放平台](https://cover.weixin.qq.com/#/doc?page=design)的当前规则与手机预览为准。Skill 不会登录微信、提交审核、购买或发放封面。

Skill 代码和技术文档按 [MIT 许可](LICENSE) 发布。依赖按各自许可证使用。
