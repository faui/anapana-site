// Site-wide motion: smooth scroll, reveals, parallax depth, pinned horizontal galleries.
// Everything is visible without JavaScript; with reduced motion only the reveals settle instantly.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(window as any).__reduce = reduce; (window as any).__ST = ScrollTrigger;

// reveals
const els = document.querySelectorAll<HTMLElement>('.rv, .split');
if (reduce || !('IntersectionObserver' in window)) els.forEach((e) => e.classList.add('in'));
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

if (!reduce) {
  const lenis = new Lenis({ duration: 1.25, easing: (t: number) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
  (window as any).__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!; if (id.length < 2) return; const t = document.querySelector(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t as HTMLElement, { offset: -60 });
  }));

  // depth: elements drift at their own speed
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
    const s = parseFloat(el.dataset.speed || '0');
    gsap.fromTo(el, { yPercent: -s * 50 }, { yPercent: s * 50, ease: 'none', scrollTrigger: { trigger: el.closest('section') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // slow zoom on media frames
  document.querySelectorAll<HTMLElement>('[data-zoom] .art, [data-zoom] img').forEach((el) => {
    gsap.fromTo(el, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // pinned horizontal gallery on wide screens
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    document.querySelectorAll<HTMLElement>('[data-hscroll]').forEach((sec) => {
      const track = sec.querySelector<HTMLElement>('.htrack'); if (!track) return;
      const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      const bar = sec.querySelector<HTMLElement>('.hbar i');
      const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1, onUpdate: (self) => { if (bar) bar.style.transform = `scaleX(${self.progress.toFixed(4)})`; } } });
      return () => tw.kill();
    });
  });

  // a day: the sky shifts from dawn to night as you read down the timeline
  const day = document.querySelector<HTMLElement>('[data-daysky]');
  if (day) {
    const sky = day.querySelector<HTMLElement>('.daysky');
    const cols = ['#1b2128', '#4a3f38', '#6d7f78', '#5d7563', '#7a5a40', '#2c2537', '#0d1014'];
    if (sky) {
      const tl = gsap.timeline({ scrollTrigger: { trigger: day, start: 'top center', end: 'bottom center', scrub: true } });
      cols.slice(1).forEach((c) => tl.to(sky, { backgroundColor: c, ease: 'none' }));
    }
    day.querySelectorAll<HTMLElement>('.tl-row').forEach((row) => ScrollTrigger.create({ trigger: row, start: 'top 62%', end: 'bottom 38%', toggleClass: 'on' }));
  }

  // counters
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count || '0'); const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.4, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('en-IN'); } }) });
  });

  // gentle magnetic pull on primary buttons
  if (matchMedia('(pointer: fine)').matches) document.querySelectorAll<HTMLElement>('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .6, ease: 'power3.out' }); });
    b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: 1.2, ease: 'power3.out' }));
  });

  addEventListener('load', () => ScrollTrigger.refresh());
}
