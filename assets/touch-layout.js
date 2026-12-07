(() => {
  'use strict';
  const flow = window.whatifFlowLayout;
  const motion = window.whatifMotion;
  const hero = document.querySelector('#intro');
  const story = document.querySelector('#about');
  const heroIf = hero.querySelector('.hero-if');
  const beats = [...story.querySelectorAll('.story-lead, #about-title, .story-close, .story-photo')];
  const closing = story.querySelector('.story-close');
  let observer, raf = 0, active = false, ifTravel = 0;
  const mix = (x, a, b) => Math.max(0, Math.min(1, (x-a)/(b-a)));
  function measure() {
    const r = heroIf.getBoundingClientRect();
    const old = parseFloat(hero.style.getPropertyValue('--touch-if-x')) || 0;
    ifTravel = (hero.clientWidth / 2 - (r.left + r.width / 2 - old)) * .45;
  }
  function render() {
    raf = 0;
    if (!active) return;
    const box = hero.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -box.top / Math.max(1,box.height)));
    const fade = mix(p, .07, .67);
    hero.style.setProperty('--touch-hero-bg', 1 - fade * .9);
    hero.style.setProperty('--touch-what', 1 - fade);
    hero.style.setProperty('--touch-what-y', -16 * fade + 'px');
    hero.style.setProperty('--touch-if-x', ifTravel * fade + 'px');
    hero.style.setProperty('--touch-title-y', -16 * fade + 'px');
    hero.style.setProperty('--touch-cue', 1 - mix(p,0,.2));
  }
  function queue() { if (active && !raf) raf = requestAnimationFrame(render); }
  function setup() {
    const enabled = flow.matches && !motion.matches && 'IntersectionObserver' in window;
    if (enabled === active) { if (enabled) { measure(); queue(); } return; }
    active = enabled;
    hero.classList.toggle('touch-hero-motion',active);
    story.classList.toggle('touch-story-active',active);
    story.classList.remove('touch-last-beat');
    observer?.disconnect();
    beats.forEach(el => { el.classList.toggle('touch-reveal',active); el.classList.remove('touch-in'); });
    if (!active) return;
    observer = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('touch-in');
        if(e.target===closing) story.classList.add('touch-last-beat');
        observer.unobserve(e.target);
      }
    }, {rootMargin:'0px 0px -9% 0px', threshold:.15});
    beats.forEach(el=>observer.observe(el));
    measure();
    queue();
  }
  flow.addEventListener('change',setup);
  motion.addEventListener('change',setup);
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',setup,{passive:true});
  document.fonts?.ready.then(() => { if(active) { measure(); queue(); } });
  setup();

  const compact = matchMedia('(max-width:599px)');
  const rig = document.querySelector('.work-rig');
  const controls = document.querySelector('.work-swipe-controls');
  const screens = [...rig.querySelectorAll('.work-monitor')];
  const buttons = [...controls.querySelectorAll('button')];
  let monitor = 0, touchFrame = 0;
  const center = (screen) => {
    const r = screen.getBoundingClientRect();
    return r.left + r.width/2;
  };
  function readSlide() {
    touchFrame = 0;
    if (!compact.matches) return;
    const mid = center(rig);
    const distances = screens.map(screen=>Math.abs(center(screen)-mid));
    monitor = distances.indexOf(Math.min(...distances));
    buttons.forEach((button,i) => {
      if (i===monitor) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
  }
  function choose(i) {
    rig.scrollTo({left:rig.scrollLeft + center(screens[i])-center(rig), behavior:motion.matches?'instant':'smooth'});
  }
  buttons.forEach((button,i)=>button.addEventListener('click',()=>choose(i)));
  rig.addEventListener('scroll',() => { if(compact.matches && !touchFrame) touchFrame=requestAnimationFrame(readSlide); },{passive:true});
  function resizeRig() {
    rig.classList.toggle('is-swipe-rig',compact.matches);
    controls.hidden = !compact.matches;
    if(compact.matches) rig.scrollLeft += center(screens[monitor])-center(rig);
    else rig.scrollLeft = 0;
    readSlide();
  }
  compact.addEventListener('change',resizeRig);
  addEventListener('resize',resizeRig,{passive:true});
  resizeRig();
})();
