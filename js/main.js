(() => {
  'use strict';
  const CONFIG = { whatsapp: '212656306779' };
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* header au scroll + parallax hero + lueur */
  const hd = $('#hd'), hi = $('#heroImg'); let tick = false;
  const onScroll = () => { const y = scrollY; hd.classList.toggle('scrolled', y > 30);
    if (hi && y < 900) hi.style.transform = `scale(1.08) translateY(${y * .12}px)`; tick = false; };
  addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(onScroll); tick = true; } }, { passive: true }); onScroll();
  if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => {
    document.body.style.setProperty('--gx', e.clientX + 'px'); document.body.style.setProperty('--gy', e.clientY + 'px'); }, { passive: true });

  /* menu mobile */
  const dr = $('#drawer'); const setDr = o => { dr.classList.toggle('open', o); dr.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; };
  $('#burger').addEventListener('click', () => setDr(true)); $('#dclose').addEventListener('click', () => setDr(false));
  $$('#drawer a').forEach(a => a.addEventListener('click', () => setDr(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setDr(false); });

  /* lien actif */
  const links = $$('.menu a'); const secs = links.map(l => $(l.getAttribute('href')));
  const no = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && no.observe(s));

  /* apparition */
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; ro.observe(el); });

  /* compteurs */
  const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const f = n => { const p = Math.min((n - t0) / 1800, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('fr-FR'); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); co.unobserve(el); }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));

  /* lueur dorée sur les cartes */
  $$('.tile').forEach(t => t.addEventListener('pointermove', e => { const r = t.getBoundingClientRect();
    t.style.setProperty('--mx', (e.clientX - r.left) + 'px'); t.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));

  /* formulaire -> WhatsApp (tous les champs visibles) */
  const form = $('#rdv');
  if (form) {
    const fields = $('#fields'), done = $('#done');
    const d = $('#d'); if (d) d.min = new Date().toISOString().split('T')[0];
    const show = sent => { fields.style.display = sent ? 'none' : ''; done.classList.toggle('on', sent); };
    const ok = () => { let v = true; $$('[required]', form).forEach(i => { const g = i.checkValidity(); i.classList.toggle('bad', !g); if (!g && v) { i.focus(); v = false; } }); return v; };
    $('[data-reset]', form).addEventListener('click', () => { form.reset(); show(false); });
    form.addEventListener('submit', e => { e.preventDefault(); if (!ok()) return;
      const v = Object.fromEntries(new FormData(form)), E = encodeURIComponent;
      const msg = `Bonjour Dr IZOUI, je souhaite prendre rendez-vous.%0A%0A👤 Nom : ${E(v.name)}%0A📞 Téléphone : ${E(v.phone)}%0A🦷 Soin : ${E(v.care)}%0A` +
        (v.date ? `📅 Date souhaitée : ${E(v.date)}%0A` : '') + (v.message ? `💬 Message : ${E(v.message)}` : '');
      open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, '_blank', 'noopener'); show(true); });
  }

  /* Fancybox */
  addEventListener('load', () => { if (window.Fancybox) Fancybox.bind('[data-fancybox]', { Thumbs: { type: 'classic' }, l10n: { CLOSE: 'Fermer', NEXT: 'Suivant', PREV: 'Précédent' } }); });
  const y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
})();
