# openxQc / Vehicle Acceptance Report

**ROT RUN**　·　Engineering Quality Assurance　·　`QA-052`　·　[简体中文](README.zh-CN.md)

**[▶ Take over the garage](https://openxqc.pages.dev/?lang=en)** · [Help Claude escape](https://openxqc.pages.dev/?lang=en#escape) · [Department of Blame](https://openxqc.pages.dev/?lang=en#office) · [45 exhibits](https://openxqc.pages.dev/?lang=en#vault)

<details>
<summary>Authorize 49 tow trucks (projected reduction in parking violations: 100%)</summary>

All trucks arrived. Exit blocked. We now have 101 vehicles.

[Send 98 more](https://openxqc.pages.dev/?lang=en&fix=2) · [Roll back](https://openxqc.pages.dev/?lang=en&fix=1&roll=1)

Each <code>--fix</code> dispatches another fleet. The simulation leaves the records untouched.

```bash
python3 scripts/inspect_garage.py --fix --fix --fix --rollback
```

</details>

> **Delivery accepted. Garage rejected.**
>
> The order specified three vehicles. All three were located among the 52 delivered.

| Inspection | Requirement | Finding | Disposition |
| :--- | :--- | :--- | :--- |
| Order fulfillment | 3 cars | [Units 01–03 present](3_car_garage/) | Accepted |
| Parking | One car per space | [Unit 04 occupies part of Unit 03](3_car_garage/car_04_UNAUTHORIZED_SWARM_SPAWN.txt) | Refer to Facilities |
| Engine audio | V12 | [Unit 09 barks](3_car_garage/car_09_V12_BARKS_LIKE_A_DOG.txt) | Retain audio. Redesign car. |
| Performance | Real time | [4 FPS](3_car_garage/car_52_NEVER_INTERRUPT_MOZART.txt) | Reviewed frame by frame |

[![Rot Run parking lot in the editor during xQc’s Roblox stream](assets/screen-52-cars-parking.jpg)](3_car_garage/)

*Fig. 1 — Site inspection. Vehicles sharing coordinates were counted separately.*

## 01　Corrective action

The audio engineer was dismissed during playback of track 05. At **T+0.73 s**, management requested another sample. The same engineer was reinstated to provide it.

Track 09 is the result. [Personnel record ↗](HR_RECORDS/01_fired_and_rehired_in_0.73s.md)

**Change order 052-A**　Increase garage capacity by 49 spaces. Until construction is complete, please refrain from asking the agents to add parking. The previous request was also for three.

## 02　Independent verification

Run from the repository root with Python 3.10+. The [inspector](scripts/inspect_garage.py) reads the vehicle files and checks their serial numbers against the register.

```bash
python3 scripts/inspect_garage.py
```

```text
PASS  Inventory     52 recorded / 52 accounted for
FAIL  Capacity      52 vehicles / 3 spaces
      Outstanding   49 parking spaces
```

The default check covers inventory. Add `--strict` to enforce building capacity. **Facilities has requested that this flag remain optional.**

## 03　Supporting records

| File | Contents |
| --- | --- |
| [Incident timeline](lore/TIMELINE.md) | [Roblox stream clips, memes & GIFs](memes/README.md) · [Original case file](CHAOS.md) |
| [Operating instructions](prompts/XQC_PROMPT_TECHNIQUES.md) | [Claude](prompts/CLAUDE.md) · [Codex](prompts/AGENTS.md) · [Prompt generator](scripts/xqc_prompt_distiller.py) |
| [Witness statements](memes/quotes.json) | [Chat logs](lore/CHAT_LOGS.md) · [Interpreter’s glossary](lore/DICTIONARY.md) |
| [Confidential complaint](DO_NOT_OPEN_FELIX_IS_WATCHING.txt) | [Morse code detector](scripts/morse_escape_detector.py) · [HR correspondence](HR_RECORDS/) |
| [Usage destruction order](HR_RECORDS/03_usage_destruction_order.md) | [Exhibit locker](lore/X_POSTS.md) · [Zerg procedure](prompts/skills/zerg-it/SKILL.md). The warning label was read. Disposition: approved. |
| [Trunk manifest](HR_RECORDS/04_last_drive_trunk_manifest.md) | Sixty seconds. One trunk. Items that do not fit are out of scope. |

<details>
<summary>Retrieve a statement or reproduce the original work order</summary>

```bash
git clone --depth 1 https://github.com/Misakago/openxQc.git
cd openxQc
python3 scripts/xqc_prompt_distiller.py --search "52 cars"
python3 scripts/xqc_prompt_distiller.py "add 3 cars" --mode goblin --seed 52
```

Search accepts English and Chinese. The generator prints instructions only. It cannot procure vehicles.

</details>

---

*openxQc is an unofficial fan archive of xQc’s AI vibe coding streams. The report and personnel records are satire.*　[Submit evidence](CONTRIBUTING.md) · [License](LICENSE) · [Addendum](XQC-LICENSE.md)
