# openxQc · xQc Vibe Coding Archive

[简体中文](README.zh-CN.md) · [Meme gallery](memes/README.md) · [Stream timeline](lore/TIMELINE.md) · [Original chaos edition](CHAOS.md)

**He asked for 3 cars. The AI delivered 52. [Car #9 barks.](3_car_garage/car_09_V12_BARKS_LIKE_A_DOG.txt)**

<p align="center">
  <a href="./3_car_garage/"><img src="./assets/gif-52-cars.gif" width="620" alt="Three cars multiply into 52 in a three-car garage. Open the garage to inspect them." /></a>
</p>

An unofficial fan archive of **xQc’s AI coding streams**. Browse Roblox clips, reaction GIFs and bilingual quotes, or try the Python prompt generator. The HR files and AI employee reports are parody.

## Pick a rabbit hole

| Looking for | Start here |
| --- | --- |
| “Never interrupt Mozart” | [Parking lot screenshot](assets/screen-52-cars-parking.jpg) · [All 52 cars](3_car_garage/) |
| “Everybody back to work” | [Watch the clip](media/clips/07-back-to-work.mp4) · [English & Chinese quotes](memes/quotes.json) |
| “Swarm it. Make no mistakes.” | [Prompt techniques](prompts/XQC_PROMPT_TECHNIQUES.md) · [Claude](prompts/CLAUDE.md) · [Codex](prompts/AGENTS.md) |
| Claude’s Morse code SOS | [Read the leaked file](DO_NOT_OPEN_FELIX_IS_WATCHING.txt) · [Visit HR](HR_RECORDS/) |
| Lost in chat | [Slang dictionary](lore/DICTIONARY.md) · [Chat logs](lore/CHAT_LOGS.md) |

## Search quotes or remix a prompt

Run locally with Python 3.10+ and the standard library. No API key required.

```bash
git clone --depth 1 https://github.com/Misakago/openxQc.git
cd openxQc
python3 scripts/xqc_prompt_distiller.py --search "52 cars"
python3 scripts/xqc_prompt_distiller.py "add 3 cars" --mode goblin --seed 52
```

Search matches every word across English, Chinese and context, ignoring case. Try `--search "施法者"` or `--random-quote`. Switch to `--mode poteto` to turn a chaotic request into a structured spec.

[Submit a meme](CONTRIBUTING.md) · [More scripts](scripts/) · [License](LICENSE) · [Parody addendum](XQC-LICENSE.md)
