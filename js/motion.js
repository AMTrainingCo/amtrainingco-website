/* Homepage motion. Text and images are fully visible without this file, and it stays off for
   visitors who ask their device for reduced motion. */
(function () {
  var root = document.documentElement;
  function show() { root.classList.remove('intro'); }
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText) { show(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    /* Headline: words rise into place */
    var h1 = new SplitText('.hero h1', { type: 'words' });
    show();
    gsap.from(h1.words, { yPercent: 60, autoAlpha: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out' });

    /* Section headings: same move, when they scroll into view */
    gsap.utils.toArray('main .h2, .apply h2').forEach(function (h) {
      var split = new SplitText(h, { type: 'words' });
      gsap.from(split.words, {
        yPercent: 50, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: h, start: 'top 88%', once: true }
      });
    });

    /* Cards and steps: rise in one after another */
    ['.tiles', '.wins', '.big', '.cards', '.steps', '.starts'].forEach(function (group) {
      gsap.utils.toArray(group).forEach(function (el) {
        gsap.from(el.children, {
          y: 36, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', clearProps: 'all',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true }
        });
      });
    });

    /* Client stories */
    gsap.utils.toArray('.feature').forEach(function (el) {
      gsap.from(el, {
        y: 40, autoAlpha: 0, duration: 0.7, ease: 'power2.out', clearProps: 'all',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    /* X-ray: uncovers down the rods as you scroll */
    gsap.fromTo('.coach-photo img', { clipPath: 'inset(0% 0% 85% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
      scrollTrigger: { trigger: '.coach-photo', start: 'top 85%', end: 'top 25%', scrub: 0.4 }
    });
  });
  show();
})();
