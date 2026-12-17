"""Stage only the static site and its public media in a new directory."""
from pathlib import Path
import json
import shutil
import sys

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1])
if out.exists():
    shutil.rmtree(out)
shutil.copytree(root / "site", out)
media = []
for folder in ("media/clips", "memes/community", "assets"):
    for path in sorted((root / folder).iterdir()):
        if path.suffix in (".jpg", ".png", ".gif", ".mp4"):
            shutil.copyfile(path, out / path.name)
            media.append(path.name)
quotes = json.loads((root / "memes/quotes.json").read_text())
(out / "data.js").write_text(
    f"const files={json.dumps(media)}, quotes={json.dumps(quotes, ensure_ascii=False)};"
)

strings = json.loads((root / "site/strings.json").read_text())
runtime = (root / "site/i18n.js").read_text()
(out / "i18n.js").write_text(
    "const STR=" + json.dumps(strings, ensure_ascii=False) + ";\n" + runtime
)

origin = "https://openxqc.pages.dev"
pages = [
    ("zh", "zh-CN", "index.html", "/"),
    ("en", "en", "en.html", "/en"),
    ("ja", "ja", "ja.html", "/ja"),
    ("ko", "ko", "ko.html", "/ko"),
]
titles = {
    "zh": "openxQc | xQc 拖车模拟器、Claude 摩斯电码越狱与直播梗图",
    "en": "openxQc | xQc Vibe Coding Garage, Claude Escape & Memes",
    "ja": "openxQc | xQc レッカーシミュレーターと Claude のモールス脱出",
    "ko": "openxQc | xQc 견인 시뮬레이터와 Claude 모스 탈출",
}
descriptions = {
    "zh": "3 个车位，52 辆车。全屏动图直接砸过来，再派拖车。跟随浏览器语言：中文、英文、日文、韩文。",
    "en": "3 spaces, 52 cars. Full-screen hits, then tow trucks. Follows your browser language.",
    "ja": "枠は3つ、車は52台。全画面で連続ヒット、それからレッカー。ブラウザの言語に従う。",
    "ko": "자리는 3개, 차는 52대. 전체 화면으로 치고, 그다음 견인. 브라우저 언어를 따른다.",
}
alternates = "\n".join(
    f'<link rel="alternate" hreflang="{html}" href="{origin}{url}">'
    for _, html, _, url in pages
) + f'\n<link rel="alternate" hreflang="x-default" href="{origin}/">'
redirect = r"""<script>
(function () {
  var path = location.pathname.replace(/\/index\.html$/, "");
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path !== "/" && path !== "") return;
  if (new URLSearchParams(location.search).get("lang")) return;
  var saved = null;
  try { saved = localStorage.getItem("openxqc-lang"); } catch (e) {}
  var want = saved;
  if (want !== "zh" && want !== "en" && want !== "ja" && want !== "ko") {
    var list = navigator.languages || [navigator.language || "en"];
    want = "en";
    for (var i = 0; i < list.length; i++) {
      var n = String(list[i]).toLowerCase();
      if (n.indexOf("zh") === 0) { want = "zh"; break; }
      if (n.indexOf("ja") === 0) { want = "ja"; break; }
      if (n.indexOf("ko") === 0) { want = "ko"; break; }
      if (n.indexOf("en") === 0) { want = "en"; break; }
    }
  }
  var paths = { zh: "/", en: "/en", ja: "/ja", ko: "/ko" };
  if (want !== "zh") location.replace(paths[want] + location.search + location.hash);
})();
</script>"""
template = (out / "index.html").read_text()
for code, html_lang, filename, url in pages:
    full = origin + url
    schema = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": "openxQc",
        "url": full,
        "description": descriptions[code],
        "inLanguage": html_lang,
        "applicationCategory": "EntertainmentApplication",
        "operatingSystem": "Web",
        "image": origin + "/cover.jpg",
    }
    head = f"""{redirect}
<title>{titles[code]}</title>
<meta name="description" content="{descriptions[code]}">
<link rel="canonical" href="{full}">
{alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="openxQc">
<meta property="og:title" content="{titles[code]}">
<meta property="og:description" content="{descriptions[code]}">
<meta property="og:url" content="{full}">
<meta property="og:image" content="{origin}/cover.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{html_lang}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>"""
    page = template.replace('lang="zh-CN"', f'lang="{html_lang}"', 1)
    page = page.replace("<!-- SEO -->", head)
    (out / filename).write_text(page)

(out / "robots.txt").write_text(
    f"User-agent: *\nAllow: /\nSitemap: {origin}/sitemap.xml\n"
)
locs = "\n".join(f"<url><loc>{origin}{url}</loc></url>" for *_, url in pages)
(out / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f"{locs}\n</urlset>\n"
)
