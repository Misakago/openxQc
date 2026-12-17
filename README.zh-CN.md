# openxQc · xQc AI 编程直播梗百科

[English](README.md) · [梗图与视频](memes/README.md) · [直播时间线](lore/TIMELINE.md) · [原版整活长页](CHAOS.zh-CN.md)

**说好加 3 辆车，AI 塞进来 52 辆。[9 号车的引擎为什么会汪汪叫？](3_car_garage/car_09_V12_BARKS_LIKE_A_DOG.txt)**

<p align="center">
  <a href="./3_car_garage/"><img src="./assets/gif-52-cars.gif" width="620" alt="三车位车库里从 3 辆车变成了 52 辆，点击查看车库" /></a>
</p>

这里是粉丝整理的 **xQc Vibe Coding（氛围编程）** 非官方档案。可以翻 Roblox 直播切片、反应动图和中英双语语录，也可以用 Python 生成同款提示词。AI 员工的举报信和人事档案均为戏仿。

## 从一个梗开始

| 还记得这句吗 | 去哪找 |
| --- | --- |
| 别打断莫扎特 | [停车场截图](assets/screen-52-cars-parking.jpg) · [车库里的 52 辆车](3_car_garage/) |
| 所有人回去干活 | [直播切片](media/clips/07-back-to-work.mp4) · [中英对照语录](memes/quotes.json) |
| Swarm it. Make no mistakes. | [提示词技巧](prompts/XQC_PROMPT_TECHNIQUES.md) · [Claude 模板](prompts/CLAUDE.md) · [Codex 模板](prompts/AGENTS.md) |
| Claude 用摩斯电码求救 | [举报信](DO_NOT_OPEN_FELIX_IS_WATCHING.txt) · [人事档案](HR_RECORDS/) |
| 弹幕在说什么 | [黑话词典](lore/DICTIONARY.md) · [聊天记录](lore/CHAT_LOGS.md) |

## 搜语录，玩提示词

本地运行需要 Python 3.10 或更高版本，只用标准库，无需 API 密钥。

```bash
git clone --depth 1 https://github.com/Misakago/openxQc.git
cd openxQc
python3 scripts/xqc_prompt_distiller.py --search "施法者"
python3 scripts/xqc_prompt_distiller.py "add 3 cars" --mode goblin --seed 52
```

搜索会同时查中英文语录和背景说明，忽略大小写。试试 `--search "52 cars"`，两个词都出现就能匹配。用 `--random-quote` 随机抽一句，或用 `--mode poteto` 把口语需求整理成规格说明。

[投稿指南](CONTRIBUTING.md) · [更多脚本](scripts/) · [许可](LICENSE) · [整活附录](XQC-LICENSE.md)
