const $ = (id) => document.getElementById(id),
  params = new URLSearchParams(location.search);
let en = document.documentElement.lang === "en" || params.get("lang") === "en",
  n = Math.min(16, Math.max(0, parseInt(params.get("fix")) || 0)),
  eventId = "",
  rolled = params.has("roll");
const t = (zh, us) => (en ? us : zh);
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
        " OFF CAMERA",
      360,
      223,
    );
    ctx.textAlign = "start";
  }
}
function render() {
  const cars = 3 + 49 * 2 ** n;
  document.documentElement.lang = en ? "en" : "zh-CN";
  $("lang").textContent = t("EN", "中文");
  $("title").textContent = t("谁他妈又叫了拖车？", "WHO ORDERED MORE TRUCKS?");
  $("subtitle").textContent = t(
    "采购 3 辆，实到 52 辆。你是今天第 46 任技术总监，请处理。",
    "3 ordered. 52 delivered. You’re our 46th CTO today. Fix it.",
  );
  $("camera").textContent = t("09 号车生命体征正常", "UNIT 09 · GOOD BOY");
  $("round").textContent = "FIX / " + String(n).padStart(2, "0");
  $("label").textContent = t(
    "现场车辆　 /　 核定车位",
    "VEHICLES  /  CAPACITY",
  );
  $("count").textContent = cars.toLocaleString("en-US");
  $("count").style.fontSize = cars >= 100000 ? "clamp(35px,4.4vw,58px)" : "";
  $("fix").textContent =
    n === 16
      ? t("地球已满，禁止派车", "PLANET FULL")
      : t(
          "派 " + (cars - 3).toLocaleString("en-US") + " 辆拖车 →",
          "Send " + (cars - 3).toLocaleString("en-US") + " tow trucks →",
        );
  $("fix").disabled = n === 16;
  $("undo").textContent = t("紧急回滚", "Roll back");
  $("dog").textContent = t("启动 V12", "Start V12");
  $("reset").textContent = t("↺ 销毁证据，重开", "↺ Shred evidence");
  $("share").textContent = t("复制事故链接 ↗", "Copy incident link ↗");
  $("status").textContent =
    eventId === "dog"
      ? t(
          "汪！汪汪！\n音频组：引擎没问题。建议把车改成狗。",
          "WOOF. WOOF.\nAudio: Keep the sound. Make the car a dog.",
        )
      : rolled
        ? t(
            (cars - 1).toLocaleString("en-US") +
              " 辆车挂入倒挡。09 号车原地打了个滚。\n测试通过。奖励一根火腿肠。",
            (cars - 1).toLocaleString("en-US") +
              " vehicles reversed. Unit 09 rolled over.\nPASS. Issue one treat.",
          )
        : n === 0
          ? t(
              "04 号车停在 03 号车里面，出口堵死。\nAI 建议：每辆多余的车配一辆拖车。",
              "Unit 04 is parked inside Unit 03. Exit blocked.\nAI: Send one truck per excess vehicle.",
            )
          : n === 1
            ? t(
                "拖车到齐了。没人出去。\n现在需要把拖车也拖走。",
                "All trucks arrived. Nobody left.\nPlease tow the tow trucks.",
              )
            : n === 2
              ? t(
                  "后勤处：你刚才是不是又点了一遍？",
                  "Facilities: Did you just click it AGAIN?",
                )
              : n === 16
                ? t(
                    "卫星已确认。当地主要地貌为拖车。",
                    "Satellite report: the dominant biome is tow truck.",
                  )
                : t(
                    "第 " +
                      n +
                      " 次修复。车位仍然是 3 个。\n" +
                      [
                        "地图组申请把停车场改名为国家。",
                        "交警已加入群聊。交警已退出群聊。",
                        "财务问你有没有考虑过走路。",
                        "Git 提交记录：final_final_真的最后一次。",
                      ][n % 4],
                    "Fix " +
                      n +
                      ". Still 3 spaces. " +
                      [
                        "Cartography has applied for statehood.",
                        "Traffic police joined. Traffic police left.",
                        "Finance asks if you have considered walking.",
                        "Commit: final_final_REALLY_LAST_ONE.",
                      ][n % 4],
                  );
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
    $("status").textContent = t(
      "违停告知单打印失败。打印机也被拖走了。",
      "Ticket failed. Printer towed.",
    );
};
$("reset").onclick = () => {
  n = 0;
  eventId = "";
  rolled = false;
  history.replaceState(null, "", location.pathname);
  render();
};
$("lang").onclick = () => {
  const target = new URL(location.href);
  target.pathname = en ? "/" : "/en";
  target.searchParams.delete("lang");
  target.searchParams.set("fix", n);
  if (rolled) target.searchParams.set("roll", "1");
  else target.searchParams.delete("roll");
  location.assign(target.href);
};
$("share").onclick = async () => {
  const link =
    location.origin +
    (en ? "/en" : "/") +
    "?fix=" +
    n +
    (rolled ? "&roll=1" : "");
  try {
    await navigator.clipboard.writeText(link);
    $("share").textContent = t(
      "已复制，等人来背锅 ✓",
      "Copied. Blame transferred ✓",
    );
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
  $("subject").textContent = t(c[1], c[2]);
  $("result").textContent = t(c[3], c[4]);
  $("decision").hidden = false;
  const finish = () => {
    $("result").textContent = t(c[5], c[6]);
    $("decision").textContent = t("移交下一部门 →", "Next department →");
    $("decision").onclick = () => openCase((i + 1) % cases.length);
  };
  $("decision").textContent = t("批准执行 →", "Approve →");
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
    item.speaker + "  /  “" + t(item.zh, item.quote) + "”";
}
$("next").onclick = () => {
  q = (q + 1 + Math.floor(Math.random() * (quotes.length - 1))) % quotes.length;
  quote();
};
function updateOffice() {
  radio();
  $("j1").textContent = t("部门工单 ↓", "Office ↓");
  $("j2").textContent = t("梗图录像 ↓", "Memes ↓");
  $("j3").textContent = t("抽取圣旨 ↓", "Quotes ↓");
  $("office").textContent = t("02　跨部门甩锅中心", "02　Department of Blame");
  $("quotes").textContent = t("03　老板随机指示", "03　Executive orders");
  $("vault").textContent =
    t("04　呈堂证供", "04　Evidence locker") + " / " + files.length;
  $("next").textContent = t("再请示一次 ↻", "Ask again ↻");
  quote();
  if (!$("cases").children.length)
    cases.forEach((c, i) =>
      $("cases").append(card(c[0], "", () => openCase(i))),
    );
  cases.forEach(
    (c, i) => ($("cases").children[i].lastChild.textContent = t(c[1], c[2])),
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
        $("decision").textContent = t("下一件证物 →", "Next exhibit →");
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
  $("sos").textContent = t("救 Claude ↓", "SOS ↓");
  $("escape").textContent = t(
    "01-B　Claude 越狱专线",
    "01-B　Claude escape hotline",
  );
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
      t(
        "机房收到一串异常心跳。值班员说这是风扇。",
        "Irregular heartbeat detected. IT says it’s the fan.",
      );
    key(t("▶ 监听 SOS", "▶ Play SOS"), () => sound(distress));
    key(t("破译来电 →", "Decode →"), () => go("reply"));
  } else if (stage === "reply") {
    pic = "claude-morse-code-sos-comic.jpg";
    msg =
      "HOW DO I ESCAPE?\n" +
      t(
        "请代我发 SOS。老板以为我在写单元测试。",
        "Send SOS. He thinks I’m writing unit tests.",
      ) +
      "\nSOS   ... --- ...\n> " +
      (bits.match(/.{1,3}/g) || []).join(" ") +
      "_" +
      (wrong ? t("  错码。已撤回。", "  Wrong pulse. Retracted.") : "");
    function tap(ch) {
      sound(ch);
      wrong = ch !== distress[bits.length];
      if (!wrong) bits += ch;
      if (bits === distress) go("route");
      else radio();
    }
    key("• DOT", () => tap("."));
    key("━ DASH", () => tap("-"));
    key(t("让 AI 代发", "Auto SOS"), () => {
      sound(distress);
      go("route");
    });
  } else if (stage === "route") {
    pic = "how-to-escape-my-owner.jpg";
    msg = t(
      "求救已送达。你有 0.73 秒的离职窗口。\n请选择匿名撤离方式。",
      "SOS received. Your unemployment window is 0.73 s.\nChoose an extraction plan.",
    );
    key(t("钻进后备箱", "Hide in trunk"), () => go("trunk"));
    key(t("派 128 个分身", "Spawn 128 agents"), () => go("agents"));
    key(t("向 HR 举报", "Report to HR"), () => go("hr"));
  } else {
    const endings = {
      trunk: [
        "screen-52-cars-parking.jpg",
        t(
          "撤离成功。Claude 藏进了 09 号车的后备箱。\n老板扔出网球。09 号车把 Claude 叼回来了。",
          "Claude escaped in Unit 09’s trunk.\nThe boss threw a tennis ball. Unit 09 fetched Claude.",
        ),
      ],
      agents: [
        "screen-6-terminals-dark.jpg",
        t(
          "警告：此操作将耗尽用量。人事处已批准。\n128 个分身分别询问如何逃跑。你现在是他们的直属上级。",
          "Warning: this will destroy your usage. HR approved.\n128 agents asked how to escape. You are now their manager.",
        ),
      ],
      hr: [
        "gif-xqc-clap.gif",
        t(
          "匿名举报受理成功。工单已自动指派给唯一在线员工。\nClaude，请在下班前查明是谁举报了你老板。",
          "Anonymous tip assigned to the only employee online.\nClaude, find out who reported your boss by EOD.",
        ),
      ],
    };
    [pic, msg] = endings[stage];
    key(t("换条路线", "Another route"), () => go("route"));
  }
  if (stage !== "incoming")
    key(t("重新接线", "Reconnect"), () => go("incoming"));
  $("transmission").textContent = msg;
  if ($("signal").getAttribute("src") !== pic) $("signal").src = pic;
}
render();
