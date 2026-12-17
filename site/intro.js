(() => {
  const el = document.querySelector("#intro"),
    replay = document.querySelector("#replay"),
    skip = document.querySelector("#skip");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pool = [
    "🍌",
    "🍌",
    "404",
    "🍌",
    "$8,105.60",
    "🍌",
    "4 FPS",
    "🍌",
    "git???",
    "🍌",
    "√2",
    "🍌",
    "WOOF!",
    "🍌",
    "SONNET",
  ];
  pool.forEach((text, i) => {
    const node = document.createElement("span"),
      a = i * 2.4;
    node.textContent = text;
    if (text !== "🍌") node.className = "ticket";
    node.style.cssText =
      "--life:" +
      (1.1 + (i % 4) * 0.2) +
      "s;--wait:" +
      i * 0.12 +
      "s;--x:" +
      Math.cos(a) * 78 +
      "cqw;--y:" +
      Math.sin(a) * 65 +
      "cqw;--r:" +
      (node.className ? Math.cos(a) * 33 : i * 95) +
      "deg";
    document.querySelector("#shrapnel").append(node);
  });
  let timer,
    closing = false;
  function close() {
    if (!el.open || closing) return;
    closing = true;
    clearTimeout(timer);
    el.classList.add("exiting");
    setTimeout(
      () => {
        el.close();
        el.classList.remove("exiting");
        closing = false;
      },
      reduced.matches ? 0 : 260,
    );
  }
  function play() {
    const en = document.documentElement.lang === "en";
    skip.textContent = en ? "SKIP ↗" : "跳过 ↗";
    document.querySelector("#stamp").textContent = en
      ? "✓ APPROVED FOR PRODUCTION"
      : "✓ 已批准直上生产环境";
    el.showModal();
    timer = setTimeout(close, 4500);
  }
  replay.onclick = play;
  el.onclick = close;
  el.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  window.addEventListener("hashchange", close);
  if (
    !location.hash &&
    !new URLSearchParams(location.search).has("fix") &&
    !reduced.matches
  )
    play();
})();
