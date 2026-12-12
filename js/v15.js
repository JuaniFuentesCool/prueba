/* =========================================================================
   ATLAS v15 · más vida sin tocar la interfaz
   · Los círculos de los gráficos se corren con el cursor y vuelven solos
     (intro, evidencia en círculos, mapa de oportunidades, mapas de Compará).
   · Las píldoras y tarjetas siguen apenas al cursor (imán).
   · Los encabezados de sección entran cuando aparecen.
   ========================================================================= */
(function (A) {
  if (!A.repel) return;
  A.repel(document.getElementById("intro-svg"), "circle", 75, 30);
  A.repel(() => document.querySelector(".ar-dots-svg"), "circle", 60, 30);
  A.repel(() => document.getElementById("op-map"), "circle", 55, 26);
  document.querySelectorAll(".cmp-map").forEach(m => A.repel(m, "circle", 40, 10));
  new MutationObserver(() => document.querySelectorAll(".cmp-map:not([data-rp])").forEach(m => { m.dataset.rp = 1; A.repel(m, "circle", 40, 10); }))
    .observe(document.body, { childList: true, subtree: true });

  // imán suave (solo con mouse)
  if (matchMedia("(hover:hover)").matches && !A.reduced) {
    let cur = null;
    document.addEventListener("pointermove", e => {
      const el = e.target.closest && e.target.closest(".btn, .chip, .mpill, .ar-card, .half, .sv-acc button, .norte-btn, .cmp-btn");
      if (cur && cur !== el) { cur.style.translate = ""; cur = null; }
      if (!el) return;
      cur = el;
      const r = el.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / r.width, dy = (e.clientY - r.top - r.height / 2) / r.height;
      el.style.translate = `${(dx * 6).toFixed(1)}px ${(dy * 5).toFixed(1)}px`;
    }, { passive: true });
  }

  // los encabezados entran al aparecer
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in15"); }), { threshold: .15 });
  const watch = () => document.querySelectorAll(".ev-h:not([data-v15]), .op-sec-h:not([data-v15]), .cpt-h:not([data-v15]), .nt-h:not([data-v15])").forEach(el => { el.dataset.v15 = 1; el.classList.add("rv15"); io.observe(el); });
  new MutationObserver(() => requestAnimationFrame(watch)).observe(document.body, { childList: true, subtree: true });
  watch();
})(window.ATLAS);
