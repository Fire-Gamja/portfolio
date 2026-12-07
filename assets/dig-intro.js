(() => {
  "use strict";
  const root=document.documentElement;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const key="gamjawork-intro-seen";
  let seen=false;
  try{seen=sessionStorage.getItem(key)==="1";}catch{}
  if(seen||motion.matches||(location.hash&&location.hash!=="#intro"))return;

  root.classList.add("dig-active");
  let ready=document.readyState==="complete";
  window.addEventListener("load",()=>{ready=true;},{once:true});
  const safety=setTimeout(()=>{root.classList.remove("dig-active");document.getElementById("dig-loader")?.setAttribute("hidden","");},7900);
  document.addEventListener("DOMContentLoaded",()=>{
    const overlay=document.getElementById("dig-loader");
    if(!overlay){root.classList.remove("dig-active");clearTimeout(safety);return;}
    const pagePieces=[...document.body.children].filter(n=>n!==overlay && ["A","HEADER","MAIN","FOOTER"].includes(n.tagName));
    pagePieces.forEach(n=>n.inert=true);
    overlay.hidden=false;
    const progress=overlay.querySelector("progress");
    const number=overlay.querySelector("[data-dig-percent]");
    const tool=overlay.querySelector("[data-dig-tool]");
    const potato=overlay.querySelector(".dig-potato");
    let frame, hold, done=false, found=false;
    overlay.focus({preventScroll:true});
    function finish(immediate=false){
      if(done)return;
      done=true;clearTimeout(safety);clearTimeout(failsafe);clearTimeout(hold);cancelAnimationFrame(frame);
      window.removeEventListener("keydown",onKey,true);
      motion.removeEventListener("change",onMotion);
      try{sessionStorage.setItem(key,"1");}catch{}
      root.classList.remove("dig-active");
      if(!immediate)root.classList.add("cover-arrive");
      pagePieces.forEach(n=>n.inert=false);
      const hadFocus=overlay.contains(document.activeElement);
      overlay.inert=true;
      if(immediate)overlay.hidden=true;
      else{overlay.classList.add("is-leaving");setTimeout(()=>{overlay.hidden=true;},190);}
      if(hadFocus){
        const heading=document.getElementById("intro-title");
        heading.tabIndex=-1;heading.focus({preventScroll:true});
      }
    }
    function onKey(e){
      if(e.key==="Tab"){e.preventDefault();overlay.focus({preventScroll:true});}
    }
    function onMotion(){if(motion.matches)finish(true);}
    const failsafe=setTimeout(()=>finish(true),7000);
    window.addEventListener("keydown",onKey,true);
    motion.addEventListener("change",onMotion);
    const started=performance.now();
    function dig(now){
      const elapsed=now-started;
      const amount=Math.min(ready?1:.96,elapsed/3950);
      const percent=Math.floor(amount*100);
      progress.value=percent;number.textContent=String(percent).padStart(2,"0")+"%";
      const depth=4+amount*14;
      const point=28+depth;
      const bob=Math.sin(elapsed/44)*2;
      tool.setAttribute("transform","translate("+(51+Math.sin(elapsed/83)*1.6)+" "+(point+bob)+") rotate("+(-17+Math.sin(elapsed/65)*11)+")");
      potato.style.opacity=String(Math.max(0,(amount-1)));
      if(percent===100&&!found){
        found=true;overlay.classList.add("is-found");
        tool.setAttribute("opacity","0");potato.style.opacity="1";
        hold=setTimeout(()=>finish(),410);
        return;
      }
      frame=requestAnimationFrame(dig);
    }
    frame=requestAnimationFrame(dig);
  },{once:true});
})();
