// AkantorCar · animaciones propias de la web (ruta, pantalla del coche, radar, Discord). Sin dependencias.
(() => {
  const RM = document.documentElement.classList.contains("rm");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const seen = (el, fn, th = 0.3) => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(el); } }), { threshold: th });
    io.observe(el);
  };

  /* ---------- La ruta del viaje: el coche avanza y salta cada aviso ---------- */
  const rt = $("#rt");
  const svg = $(".route");
  if (rt && svg) {
    const len = rt.getTotalLength();
    const done = $(".route__done", svg), car = $(".route__car", svg), halo = $(".route__halo", svg), toast = $(".toast");
    const pins = $$(".pinpos", svg).map((g) => {
      const f = +g.dataset.f, pt = rt.getPointAtLength(f * len);
      g.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      return { pin: $(".pin", g), f, msg: g.dataset.msg, icon: g.dataset.icon, cam: g.hasAttribute("data-cam") };
    });
    let hideT, last = null;
    const say = (x) => {
      const b = $("b", toast); b.textContent = x.icon; b.className = x.cam ? "cam" : "";
      $("span", toast).textContent = x.msg; toast.classList.add("on");
      clearTimeout(hideT); hideT = setTimeout(() => toast.classList.remove("on"), 1900);
    };
    const place = (f) => {
      const p = rt.getPointAtLength(f * len);
      car.setAttribute("cx", p.x); car.setAttribute("cy", p.y); halo.setAttribute("cx", p.x); halo.setAttribute("cy", p.y);
      done.style.strokeDashoffset = 1 - f;
    };
    if (RM) { place(1); pins.forEach((x) => x.pin.classList.add("past")); }
    else {
      let t0 = performance.now();
      const LAP = 18000;
      const frame = (now) => {
        let u = (now - t0) / LAP;
        if (u > 1.1) { t0 = now; u = 0; last = null; pins.forEach((x) => x.pin.classList.remove("past", "hit")); }
        const f = Math.min(u, 1);
        place(f);
        pins.forEach((x) => {
          const hit = f >= x.f - 0.014 && f <= x.f + 0.006;
          x.pin.classList.toggle("hit", hit);
          if (f > x.f) x.pin.classList.add("past");
          if (hit && last !== x) { last = x; say(x); }
        });
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  }

  /* ---------- Pantallas del coche: capturas reales que se turnan ---------- */
  $$("[data-slides]").forEach((box) => {
    const imgs = $$("img", box), cap = box.parentElement.querySelector(".car__cap");
    const dots = document.createElement("div"); dots.className = "car__dots";
    imgs.forEach(() => dots.append(document.createElement("i"))); box.append(dots);
    let i = 0;
    const show = (k) => {
      imgs.forEach((im, j) => im.classList.toggle("on", j === k));
      [...dots.children].forEach((d, j) => d.classList.toggle("on", j === k));
      if (cap) cap.textContent = imgs[k].alt;
    };
    show(0);
    if (!RM) seen(box, () => setInterval(() => { i = (i + 1) % imgs.length; show(i); }, +box.dataset.ms || 2800), 0.2);
  });

  /* ---------- Radar: la cuenta atrás de la carátula ---------- */
  const rd = $("[data-radar]");
  if (rd) seen(rd, async () => {
    const m = $("[data-m]", rd), sp = $("[data-sp]", rd), bar = $(".radar__bar span", rd);
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    if (RM) { m.textContent = "300"; sp.textContent = "68"; bar.style.setProperty("--k", 0.7); return; }
    for (;;) {
      rd.classList.remove("cam");
      for (let d = 900; d >= 100; d -= 10) {
        const v = d > 650 ? 84 : d > 420 ? 77 : 68;
        m.textContent = d; sp.textContent = v;
        rd.classList.toggle("over", v > 73); rd.classList.toggle("close", d < 350);
        bar.style.setProperty("--k", (900 - d) / 800);
        await sleep(45);
      }
      rd.classList.remove("close", "over"); rd.classList.add("cam");
      await sleep(4200);
    }
  }, 0.4);

  /* ---------- Discord: el mapa se dibuja y los marcadores cambian de nombre ---------- */
  const dc = $("[data-dc]");
  if (dc) {
    if (rt) {
      const L = rt.getTotalLength(), a = rt.getPointAtLength(0), b = rt.getPointAtLength(L);
      $(".dc__a", dc).setAttribute("cx", a.x); $(".dc__a", dc).setAttribute("cy", a.y);
      $(".dc__b", dc).setAttribute("cx", b.x); $(".dc__b", dc).setAttribute("cy", b.y);
    }
    seen(dc, () => dc.classList.add("is-in"), 0.35);
  }
  $$("[data-alt]").forEach((li, n) => {
    const words = li.dataset.alt.split("|"), s = $("span", li);
    let k = 0;
    if (!RM) setInterval(() => {
      s.style.opacity = 0;
      setTimeout(() => { k = (k + 1) % words.length; s.textContent = words[k]; s.style.opacity = 1; }, 300);
    }, 2400 + n * 500);
  });
})();
