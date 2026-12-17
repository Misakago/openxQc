"""Stage only the static site and its public media in a new directory."""
from pathlib import Path
import json
import shutil
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1])
shutil.copytree(root / "site", out)
media = []
for folder in ("media/clips", "memes/community", "assets"):
    for path in sorted((root / folder).iterdir()):
        if path.suffix in (".jpg", ".png", ".gif", ".mp4"):
            shutil.copyfile(path, out / path.name)
            media.append(path.name)
quotes = json.loads((root / "memes/quotes.json").read_text())
(out / "data.js").write_text(f"const files={json.dumps(media)}, quotes={json.dumps(quotes, ensure_ascii=False)};")

origin = "https://openxqc.pages.dev"
template = (out / "index.html").read_text().replace("<!-- MASCOT -->", (out / "monkey.svg").read_text())
for english in (False, True):
    lang = "en" if english else "zh-CN"
    url = origin + ("/en" if english else "/")
    title = ("openxQc | xQc Vibe Coding Garage, Claude Escape & Memes" if english else
             "openxQc | xQc 拖车模拟器、Claude 摩斯电码越狱与直播梗图")
    description = ("Order tow trucks, decode Claude’s SOS and explore xQc stream clips, reaction GIFs and bilingual quotes in this unofficial fan simulator." if english else
                   "3 个车位，52 辆车。在线体验 xQc Vibe Coding 拖车模拟器，破译 Claude\n          的摩斯电码求救，浏览 Roblox\n          直播切片、梗图和双语语录。")
    schema = dict({"@context":"https://schema.org","@type":"WebApplication"},name="openxQc",url=url,
                  description=description,inLanguage=lang,applicationCategory="EntertainmentApplication",
                  operatingSystem="Web",image=origin+"/cover.jpg")
    head = f'''<title>{title}</title>
<meta name="description" content="{description}">
<link rel="canonical" href="{url}">
<link rel="alternate" hreflang="zh-CN" href="{origin}/">
<link rel="alternate" hreflang="en" href="{origin}/en">
<link rel="alternate" hreflang="x-default" href="{origin}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="openxQc">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{description}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{origin}/cover.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(schema,ensure_ascii=False)}</script>'''
    page = template.replace("<!-- SEO -->", head)
    if english:
        for src, dst in [
            ("跳过 ↗", "SKIP ↗"), ("已批准直上生产环境", "APPROVED FOR PRODUCTION"),
            ('lang="zh-CN"', 'lang="en"'), ('🐒 重播','🐒 Replay'), ('>EN<','>中文<'),
            ('谁他妈又叫了拖车？','WHO ORDERED MORE TRUCKS?'),
            ('采购 3 辆，实到 52 辆。你是今天第 46 任技术总监，请处理。','3 ordered. 52 delivered. You’re our 46th CTO today. Fix it.'),
            ('跨部门甩锅中心','Department of Blame'),('Claude 摩斯电码越狱','Claude Morse code escape'),
            ('xQc 双语语录','Bilingual xQc quotes'),('直播切片、GIF 与梗图','Stream clips, GIFs and memes'),
            ('非官方 xQc 直播梗互动站。在三车位车库里调度拖车，破解 Claude\n          的摩斯电码，体验 0.73 秒返聘、V12 狗叫和「I was root 2」。收录 Roblox\n          直播切片、反应 GIF 和中英双语语录。',
             'An unofficial xQc fan simulator. Dispatch tow trucks to a three-car garage, decode Claude’s Morse code and relive the 0.73-second rehire, barking V12 and “I was root 2.” Browse Roblox clips, reaction GIFs and bilingual quotes.'),
            ('Claude 越狱专线','Claude escape hotline'),('梗图与视频','Memes and clips'),('href="/en">English','href="/">简体中文')]:
            if src not in page:
                raise ValueError(f"Missing translation source: {src}")
            page = page.replace(src,dst)
    (out / ("en.html" if english else "index.html")).write_text(page)
(out / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n")
(out / "sitemap.xml").write_text(f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>{origin}/</loc></url><url><loc>{origin}/en</loc></url>
</urlset>''')
