# 六套微信异形红包

[返回首页](../README.md)　[Skill 源码](../skills/wechat-hongbao/SKILL.md)　[设计思路与提示词](../skills/wechat-hongbao/references/design.md)

![整只变形](../media/objects.jpg)

![原图延伸](../media/edges.jpg)

| 效果 | 预览 | 文件 | 换成自己的素材 |
| --- | --- | --- | --- |
| 招财猫扭蛋机 | [试装](machine/result/preview.html) · [反光演示](../media/motion.mp4) | [静态](machine/result/upload/) · [动态挂件](machine/result/optional/pendant-24fps.zip) | 用 [母图](machine/master.png) 的外形比例重新画。换成宠物或玩具，保留猫耳和机脚。更换轮廓要重定 [光点](machine/lights.json) |
| 小羊拍立得 | [试装](camera/result/preview.html) | [静态](camera/result/upload/) | [相机母图](camera/master.png) 参考 [同一只小羊](lamb/source.png)，换照片要保留空白相纸边 |
| 橘猫爆米花 | [试装](corn/result/preview.html) | [静态](corn/result/upload/) | 对照 [第一版](corn/source.png) 和 [定稿](corn/master.png)，换成你家猫，眼睛放在中间附近 |
| 羊毛小羊 | [试装](lamb/result/preview.html) | [静态](lamb/result/upload/) | [角色](lamb/source.png)、[初稿](lamb/art.png)、[主图](lamb/final.png)、[探头层](lamb/top.png) |
| 版画锦鲤 | [试装](koi/result/preview.html) | [静态](koi/result/upload/) | [主图](koi/art.png) 和 [尾巴](koi/top.png) 同一套墨色 |
| 纸雕喜鹊 | [试装](bird/result/preview.html) | [静态](bird/result/upload/) | [主图](bird/art.png) 和 [梅枝](bird/top.png) 同一套纸纹与折痕 |

每套都有 plan.json，里面记录放置坐标。result/upload 放三张静态稿。result/optional 只在对应入口使用，尤其是整件物品的 720×264 气泡背景，须在微信后台允许更换气泡图时再用。preview.html 直接双击打开。没有账号也能看本地试装。不要将预览当上传稿。示范画面未提审，不建议原样重复申报。

## 从完整工程重新导出

在项目根目录运行，需 Node.js 20 以上。首次安装要下载 sharp 和 fflate。更换第二行示例名即可复现其他款，目标目录应为空。

```sh
npm ci --prefix skills/wechat-hongbao --no-fund --no-audit
node skills/wechat-hongbao/scripts/pack.mjs build examples/machine/plan.json my-machine
node skills/wechat-hongbao/scripts/pack.mjs verify my-machine/upload
node skills/wechat-hongbao/scripts/sparkle.mjs my-machine/upload/pendant.png examples/machine/lights.json my-motion
```

## 给模型的三条整物提示

**扭蛋机**　透明底竖版，正面平视一台近长方形的红釉金属扭蛋机，两只猫耳、顶端小金星，两个短脚。大玻璃柜内上半留暗红空面，下半放眨眼举爪的白猫与红金绿胶囊球。猫耳最高点从整机约 38% 高度开始。下三分之一为浅朱红空面，左右两根细金线，留空等系统按钮叠上来。不要自行绘制任何按钮、品牌或文字，完整轮廓，无地面阴影。

**拍立得**　参考小羊原图，保留奶白卷毛、焦糖角和一叶橘子。透明底正视红色复古即影即有相机，头顶伸出一张几乎等宽的白边相纸，红色点点胶带压在上沿。相纸里小羊前蹄搭在白边，头顶以上留大块深红毛毡。左闪光窗、右小取景窗，正面中间纯红皮纹，镜头位置留空。不要生成字、品牌和界面。

**爆米花桶**　真实质感的焦糖爆米花铺成接近直身的宽墙，顶上高低错落。参考猫从中间露出脸，眼睛在整体高度 50% 至 55%，两只爪子搭住桶沿。桶口在约 68% 高度，朱红桶身两侧极细奶白竖纹和金星，中央大红。正面平视无透视，轮廓完整，独立透明 PNG，无商标、文字、地面和投影。

图像是生成示范，未附任何用户聊天截图或第三方设计模板。软件许可限于 Skill 代码与随附技术文档。
