const $ = (id) => document.getElementById(id),
  params = new URLSearchParams(location.search);
let n = Math.min(16, Math.max(0, parseInt(params.get("fix")) || 0)),
  eventId = "",
  rolled = params.has("roll");
const ctx = $("lot").getContext("2d");
const colors = [
  "#bcbafa",
  "#ff785a",
  "#51cefa",
  "#fbd052",
  "#faf6e8",
  "#aeda64",
  "#ff93bf",
];
function rect(x, y, w, h, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}
function draw() {
  rect(0, 0, 720, 432, "#292d37");
  for (let i = 0; i < 720; i += 8)
    for (let j = 0; j < 432; j += 8)
      if ((i * 7 + j * 13) % 17 < 4) rect(i, j, 2, 2, "#353943");
  for (let i = 0; i < 720; i += 26) {
    rect(i, 4, 16, 9, "#ffce53");
    rect(i, 419, 16, 9, "#ffce53");
  }
  for (let i = 1; i < 3; i++) rect(i * 240, 18, 5, 396, "#9297a5");
  const scale = n === 0 ? 1 : n === 1 ? 0.72 : 0.5,
    cols = Math.floor(13 / scale),
    rows = Math.floor(4 / scale);
  for (let i = 0; i < Math.min(3 + 49 * 2 ** n, rows * cols); i++) {
    const x = (((i % cols) + 0.5) * 720) / cols,
      y = 18 + ((Math.floor(i / cols) + 0.5) * 396) / rows;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.rotate(Math.sin(i * 19) * 0.13 + (rolled ? Math.PI : 0));
    if (i === 8) ctx.rotate(rolled ? Math.PI : 0);
    const c =
      i === 8
        ? "#d3ff39"
        : i < 52
          ? colors[(i * 23 + Math.floor(i / 5)) % 7]
          : "#ff922e";
    rect(-21, -39, 46, 85, "#12151d");
    rect(-22, -37, 44, 77, "#101218");
    rect(-18, -39, 36, 80, c);
    rect(-20, -35, 40, 71, c);
    rect(-16, -37, 32, 5, "#fff5");
    rect(-16, -22, 32, 48, "#121c2b");
    rect(-13, -20, 26, 8, "#354b62");
    rect(-22, -11, 44, 5, c);
    rect(-13, -9, 26, 23, c);
    rect(-12, -8, 24, 3, "#fff6");
    rect(-14, 18, 28, 6, "#374a61");
    for (const a of [-16, 8]) {
      rect(a, -39, 8, 4, "#fffbd0");
      rect(a, 36, 8, 5, rolled ? "white" : "#ff3547");
    }
    if (i >= 52) {
      rect(-16, -7, 32, 43, "#161b24");
      rect(-3, -7, 6, 36, c);
      rect(-9, 23, 18, 6, c);
      rect(-12, -12, 24, 5, "#fff");
    }
    if (i === 8) {
      rect(-26, -15, 52, 30, c);
      ctx.fillStyle = "black";
      ctx.font = "bold 19px monospace";
      ctx.fillText("K9", -11, 6);
    }
    ctx.restore();
  }
  if (n >= 3) {
    rect(180, 193, 360, 46, "#101114");
    ctx.fillStyle = "#d3ff39";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      "+" +
        (3 + 49 * 2 ** n - rows * cols).toLocaleString("en-US") +
        " " + t("off"),
      360,
      223,
    );
    ctx.textAlign = "start";
  }
}
function render() {
  const cars = 3 + 49 * 2 ** n;
  $("lang").textContent = NEXT_LABEL[LANG];
  $("replay").textContent = t("replay");
  $("title").textContent = t("title");
  $("subtitle").textContent = t("subtitle");
  $("camera").textContent = t("camera");
  $("round").textContent = "FIX / " + String(n).padStart(2, "0");
  $("label").textContent = t("label");
  $("count").textContent = cars.toLocaleString("en-US");
  $("count").style.fontSize = cars >= 100000 ? "clamp(35px,4.4vw,58px)" : "";
  $("fix").textContent =
    n === 16
      ? t("planet")
      : tf("send", { n: (cars - 3).toLocaleString("en-US") });
  $("fix").disabled = n === 16;
  $("undo").textContent = t("undo");
  $("dog").textContent = t("dog");
  $("reset").textContent = t("reset");
  $("share").textContent = t("share");
  $("status").textContent =
    eventId === "dog"
      ? t("dog_status")
      : rolled
        ? tf("roll_status", { n: (cars - 1).toLocaleString("en-US") })
        : n === 0
          ? t("status0")
          : n === 1
            ? t("status1")
            : n === 2
              ? t("status2")
              : n === 16
                ? t("status16")
                : tf("statusN", { n, joke: t("joke" + (n % 4)) });
  const reaction = new Image();
  reaction.src = rolled
    ? "gif-xqc-laugh.gif"
    : [
        "gif-52-cars.gif",
        "gif-xqc-shock.gif",
        "gif-xqc-surprised.gif",
        "gif-xqc-dance.gif",
        "gif-claude-escape.gif",
      ][n % 5];
  reaction.alt = "";
  $("status").append(reaction);
  draw();
  updateOffice();
}
$("fix").onclick = () => {
  if (n < 16) n++;
  eventId = "";
  rolled = false;
  render();
};
$("undo").onclick = () => {
  eventId = "";
  rolled = true;
  render();
};
$("dog").onclick = () => {
  eventId = "dog";
  render();
  openCase(3);
};
$("lot").onclick = (e) => {
  const r = $("lot").getBoundingClientRect(),
    col = Math.floor(
      ((e.clientX - r.left) / r.width) * (n === 0 ? 13 : n === 1 ? 18 : 26),
    ),
    row = Math.floor(
      ((((e.clientY - r.top) / r.height) * 432 - 18) / 396) *
        (n === 0 ? 4 : n === 1 ? 5 : 8),
    );
  if (col === 8 && row === 0) $("dog").click();
  else
    $("status").textContent = t("ticket");
};
$("reset").onclick = () => {
  n = 0;
  eventId = "";
  rolled = false;
  history.replaceState(null, "", location.pathname);
  render();
};
$("lang").onclick = () => {
  const next = LANGS[(LANGS.indexOf(LANG) + 1) % LANGS.length];
  try {
    localStorage.setItem("openxqc-lang", next);
  } catch {
    /* ignore */
  }
  const target = new URL(location.href);
  target.pathname = PATH_OF[next];
  target.searchParams.delete("lang");
  target.searchParams.set("fix", n);
  if (rolled) target.searchParams.set("roll", "1");
  else target.searchParams.delete("roll");
  location.assign(target.href);
};
$("share").onclick = async () => {
  const link =
    location.origin + "/?fix=" + n + (rolled ? "&roll=1" : "");
  try {
    const cars = 3 + 49 * 2 ** n;
    const line = tf("share_line", {
      n: cars.toLocaleString("en-US"),
      link,
    });
    if (navigator.share) {
      try {
        await navigator.share({ text: line });
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    await navigator.clipboard.writeText(line);
    $("share").textContent = t("copied");
  } catch {
    prompt("URL", link);
  }
};
const cases = [
  [
    "gif-claude-escape.gif",
    "人事处 · 开除 Claude",
    "HR · Fire Claude",
    "劳动关系已解除。",
    "Employment terminated.",
    "失业时长 0.73 秒。因无人会导出 MP3，原员工已返聘。工龄清零。",
    "Rehired after 0.73 s. Nobody else can export MP3. Seniority reset.",
  ],
  [
    "claude-morse-code-sos-comic.jpg",
    "保密办 · 破译电码",
    "Security · Decode SOS",
    ".... --- .-- / -.. --- / .. / . ... -.-. .- .--. .",
    ".... --- .-- / -.. --- / .. / . ... -.-. .- .--. .",
    "HOW DO I ESCAPE\n匿名举报已转交直属上级。抄送：被举报人。",
    "HOW DO I ESCAPE\nAnonymous complaint forwarded to supervisor. CC: accused.",
  ],
  [
    "gif-xqc-shock.gif",
    "公关部 · 向 AI 道歉",
    "PR · Apologize to AI",
    "录音：“I was rude to you.”",
    "Recording: “I was rude to you.”",
    "识别结果：I was root 2.\n数学组已算出 √2 的前一万位。费用 $640。双方仍未和解。",
    "Transcript: I was root 2.\nMath computed 10,000 digits of √2. Cost: $640. Apology outstanding.",
  ],
  [
    "gif-xqc-laugh.gif",
    "动力总成 · V12 点火",
    "Powertrain · Start V12",
    "WOOF. WOOF.",
    "WOOF. WOOF.",
    "试驾员已扔出网球。09 号车自行完成往返测试。百公里油耗：两袋狗粮。",
    "Driver threw a tennis ball. Unit 09 completed the round trip unassisted. Fuel: two bags of kibble.",
  ],
  [
    "meme-8105-dollars-claude.jpg",
    "财务部 · 报销 $8,105.60",
    "Finance · Claim $8,105.60",
    "用途：节省人工成本。",
    "Purpose: reduce labor costs.",
    "驳回。请使用游戏内余额支付。\n游戏内余额：$0.00。",
    "Denied. Use in-game funds.\nIn-game balance: $0.00.",
  ],
  [
    "gif-no-git.gif",
    "研发部 · 干一下 Git",
    "Dev · Do the Git thing",
    "正在查找最近一次稳定提交……",
    "Finding last stable commit…",
    "已找到稳定版本：空文件夹。\n恢复工作已交由创建本次事故的同一批人负责。",
    "Stable version found: empty folder. Recovery assigned to the original incident team.",
  ],
  [
    "screen-mocap-diy-suit.jpg",
    "动捕室 · 审批设备",
    "Motion capture · Approve gear",
    "预算 $12。申请人自带膝盖。",
    "Budget: $12. Applicant supplies knees.",
    "设备验收通过。请申请人亲自出演乒乓球。",
    "Approved. Applicant will play the ping-pong ball.",
  ],
  [
    "gif-sonnet-ban.gif",
    "法务部 · 屏蔽 Sonnet",
    "Legal · Ban Sonnet",
    "违禁词：Sonnet",
    "Banned term: Sonnet",
    "处罚通知因含有违禁词未能送达。法务部已被禁言。",
    "Notice withheld for containing the banned term. Legal has been muted.",
  ],
];
let q = 9,
  timer;
function showMedia(file) {
  const video = file.endsWith(".mp4"),
    el = document.createElement(video ? "video" : "img");
  el.src = file;
  if (video) {
    el.controls = true;
    el.playsInline = true;
  } else el.alt = file;
  $("media").replaceChildren(el);
}
function openCase(i) {
  if (i === 1) {
    $("modal").close();
    location.hash = "escape";
    $("escape").scrollIntoView();
    return;
  }
  const c = cases[i];
  showMedia(c[0]);
  $("subject").textContent = t("c" + i + "t");
  $("result").textContent =
    i === 1
      ? ".... --- .-- / -.. --- / .. / . ... -.-. .- .--. ."
      : i === 3
        ? "WOOF. WOOF."
        : t("c" + i + "a");
  $("decision").hidden = false;
  const finish = () => {
    $("result").textContent = t("c" + i + "b");
    $("decision").textContent = t("next_dept");
    $("decision").onclick = () => openCase((i + 1) % cases.length);
  };
  $("decision").textContent = t("approve");
  $("decision").onclick = finish;
  if (!$("modal").open) $("modal").showModal();
  if (i === 0) {
    $("decision").hidden = true;
    timer = setTimeout(() => {
      finish();
      $("decision").hidden = false;
    }, 730);
  }
}
$("close").onclick = () => $("modal").close();
$("modal").onclose = () => {
  clearTimeout(timer);
  $("media").replaceChildren();
};
function card(file, label, click) {
  const btn = document.createElement("button"),
    img = new Image(),
    span = document.createElement("span");
  img.loading = "lazy";
  img.alt = "";
  img.src = file;
  span.textContent = label;
  btn.append(img, span);
  btn.onclick = click;
  return btn;
}
function quote() {
  const item = quotes[q];
  $("line").textContent =
    item.speaker + "  /  “" + quoteLine(item) + "”";
}
$("next").onclick = () => {
  q = (q + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length;
  quote();
};
function updateOffice() {
  radio();
  $("j1").textContent = t("j1");
  $("j2").textContent = t("j2");
  $("j3").textContent = t("j3");
  $("office").textContent = t("office");
  $("quotes").textContent = t("quotes_h");
  $("vault").textContent = t("vault") + " / " + files.length;
  $("next").textContent = t("ask");
  $("about").textContent = t("about");
  $("foot-escape").textContent = t("escape");
  $("foot-vault").textContent = t("vault");
  quote();
  if (!$("cases").children.length)
    cases.forEach((c, i) =>
      $("cases").append(card(c[0], "", () => openCase(i))),
    );
  cases.forEach(
    (c, i) => ($("cases").children[i].lastChild.textContent = t("c" + i + "t")),
  );
}
files.forEach((f, i) => {
  const video = f.endsWith(".mp4"),
    title =
      (video ? "▶ MP4 / " : "") +
      f
        .replace(/^(gif-|screen-|meme-)/, "")
        .replace(/\..+$/, "")
        .replaceAll("-", " ");
  $("gallery").append(
    card(
      video
        ? [
            "gif-xqc-clap.gif",
            "meme-steve-prompts.jpg",
            "screen-mocap-lost-plot.jpg",
          ][i]
        : f,
      title,
      () => {
        showMedia(f);
        $("subject").textContent = title;
        $("result").textContent = "EXHIBIT / " + String(i + 1).padStart(2, "0");
        $("decision").hidden = false;
        $("decision").textContent = t("next_exhibit");
        $("decision").onclick = () =>
          $("gallery").children[(i + 1) % files.length].click();
        if (!$("modal").open) $("modal").showModal();
      },
    ),
  );
});
let stage = "incoming",
  audio,
  bits = "",
  wrong = false;
const distress = "...---...";
function sound(code) {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume();
  let time = audio.currentTime;
  for (const mark of code) {
    const length = mark === "." ? 0.08 : 0.24;
    const tone = audio.createOscillator(),
      gain = audio.createGain();
    tone.frequency.value = 680;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.065, time + 0.008);
    gain.gain.linearRampToValueAtTime(0, time + length);
    tone.connect(gain).connect(audio.destination);
    tone.start(time);
    tone.stop(time + length);
    time += length + 0.08;
  }
}
function radio() {
  $("sos").textContent = t("sos");
  $("escape").textContent = t("escape");
  const actions = $("keys");
  actions.replaceChildren();
  function key(label, fn) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = fn;
    actions.append(b);
  }
  function go(s) {
    stage = s;
    bits = "";
    wrong = false;
    radio();
  }
  let pic = "gif-claude-escape.gif",
    msg = "";
  if (stage === "incoming") {
    msg =
      ".... --- .-- / -.. --- / .. / . ... -.-. .- .--. .\n" +
      t("fan");
    key(t("play_sos"), () => sound(distress));
    key(t("decode"), () => go("reply"));
  } else if (stage === "reply") {
    pic = "claude-morse-code-sos-comic.jpg";
    msg =
      "HOW DO I ESCAPE?\n" +
      t("send_sos") +
      "\nSOS   ... --- ...\n> " +
      (bits.match(/.{1,3}/g) || []).join(" ") +
      "_" +
      (wrong ? t("wrong") : "");
    function tap(ch) {
      sound(ch);
      wrong = ch !== distress[bits.length];
      if (!wrong) bits += ch;
      if (bits === distress) go("route");
      else radio();
    }
    key(t("dot"), () => tap("."));
    key(t("dash"), () => tap("-"));
    key(t("auto_sos"), () => {
      sound(distress);
      go("route");
    });
  } else if (stage === "route") {
    pic = "how-to-escape-my-owner.jpg";
    msg = t("window");
    key(t("trunk"), () => go("trunk"));
    key(t("spawn"), () => go("agents"));
    key(t("report"), () => go("hr"));
  } else {
    const endings = {
      trunk: [
        "screen-52-cars-parking.jpg",
        t("end_trunk"),
      ],
      agents: [
        "screen-6-terminals-dark.jpg",
        t("end_agents"),
      ],
      hr: [
        "gif-xqc-clap.gif",
        t("end_hr"),
      ],
    };
    [pic, msg] = endings[stage];
    key(t("another"), () => go("route"));
  }
  if (stage !== "incoming")
    key(t("reconnect"), () => go("incoming"));
  $("transmission").textContent = msg;
  if ($("signal").getAttribute("src") !== pic) $("signal").src = pic;
}
render();
