(() => {
  const el = document.querySelector("#intro"),
    reel = document.querySelector("#reel"),
    hit = document.querySelector("#hit"),
    flash = document.querySelector("#flash"),
    track = document.querySelector(".track"),
    skip = document.querySelector("#skip"),
    replay = document.querySelector("#replay");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const beats = [
    "cover-xqc-locked-in.gif",
    "gif-52-cars.gif",
    "gif-xqc-rage-mic.gif",
    "gif-claude-escape.gif",
    "gif-sonnet-ban.gif",
    "gif-no-git.gif",
    "gif-xqc-shock.gif",
    "gif-xqc-laugh.gif",
    "gif-xqc-slam.gif",
    "gif-xqc-clap.gif",
  ];
  beats.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
  let index = 0,
    timer,
    closing = false,
    audio;
  function thump() {
    if (reduced || !window.AudioContext) return;
    audio ??= new AudioContext();
    audio.resume();
    const time = audio.currentTime,
      osc = audio.createOscillator(),
      gain = audio.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(90 + index * 18, time);
    osc.frequency.exponentialRampToValueAtTime(40, time + 0.12);
    gain.gain.setValueAtTime(0.09, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    osc.connect(gain).connect(audio.destination);
    osc.start(time);
    osc.stop(time + 0.14);
  }
  function punch(node) {
    node.classList.remove("slam");
    void node.offsetWidth;
    node.classList.add("slam");
  }
  function show(i) {
    index = i;
    const src = beats[i];
    reel.src = src;
    hit.textContent = t("beat" + i);
    skip.textContent = t("skip");
    track.style.transform = "scaleX(" + (i + 1) / beats.length + ")";
    punch(reel);
    punch(hit);
    punch(flash);
    thump();
  }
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
      reduced ? 0 : 260,
    );
  }
  function arm() {
    clearTimeout(timer);
    timer = setTimeout(next, reduced ? 1600 : 900);
  }
  function next() {
    if (index >= beats.length - 1) close();
    else {
      show(index + 1);
      arm();
    }
  }
  function play() {
    if (el.open) return;
    show(0);
    el.showModal();
    arm();
  }
  skip.onclick = (event) => {
    event.stopPropagation();
    close();
  };
  el.onclick = next;
  el.oncancel = (event) => {
    event.preventDefault();
    close();
  };
  replay.onclick = play;
  window.addEventListener("hashchange", close);
  if (
    !location.hash &&
    !new URLSearchParams(location.search).has("fix") &&
    !reduced
  )
    play();
})();
